import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FolderOpen,
  HardDriveDownload,
  Mic,
  Monitor,
  Radio,
  RotateCcw,
  Square,
  Trash2,
  Video,
  Volume2
} from 'lucide-react';
import { Language } from '../../types/cpmai';
import {
  RECORDER_VIDEO_BITRATE_PRESETS,
  clearIdbRecordingChunks,
  createWebWorkerTickerUrl,
  encodePcm16WavBlob,
  loadRecoveredRecordingFromIdb,
  saveRecordingChunkToIdb,
  selectBestRecorderMimeType
} from '../../utils/instructorStudioEngine';
import { saveBlobToUserDevice, tauriOpenFolderForFile } from '../../utils/desktopBridge';

interface ClassRecorderStudioProps {
  lang: Language;
}

type AudioCaptureMode = 'system_raw' | 'system_plus_mic' | 'muted';

export const ClassRecorderStudio: React.FC<ClassRecorderStudioProps> = () => {
  const [bitrateBps, setBitrateBps] = useState<number>(RECORDER_VIDEO_BITRATE_PRESETS[1].bps);
  const [audioMode, setAudioMode] = useState<AudioCaptureMode>('system_plus_mic');
  const [enableHdrSrgbFix, setEnableHdrSrgbFix] = useState<boolean>(true);
  const [recordingState, setRecordingState] = useState<'idle' | 'recording'>('idle');
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [capturedSizeMb, setCapturedSizeMb] = useState<number>(0);
  const [activeMimeType, setActiveMimeType] = useState<string>('');
  const [saveProgress, setSaveProgress] = useState<number | null>(null);
  const [lastSavedPath, setLastSavedPath] = useState<string | null>(null);
  const [lastRecordedBlob, setLastRecordedBlob] = useState<Blob | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [recoveredBackup, setRecoveredBackup] = useState<{
    sessionTag: string;
    mimeType: string;
    blob: Blob;
    chunkCount: number;
  } | null>(null);

  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const pcmSamplesRef = useRef<Float32Array[]>([]);
  const audioSampleRateRef = useRef<number>(48000);

  // Check crash recovery in IndexedDB on mount
  useEffect(() => {
    loadRecoveredRecordingFromIdb()
      .then((found) => {
        if (found && found.chunkCount > 0 && found.blob.size > 0) {
          setRecoveredBackup(found);
        }
      })
      .catch(() => {});
  }, []);

  // Elapsed timer during live recording
  useEffect(() => {
    if (recordingState !== 'recording') return;
    const t = window.setInterval(() => setElapsedSec((prev) => prev + 1), 1000);
    return () => window.clearInterval(t);
  }, [recordingState]);

  const formatDuration = (sec: number): string => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  const handleStartRecording = async () => {
    setErrorMsg(null);
    setLastSavedPath(null);
    chunksRef.current = [];
    pcmSamplesRef.current = [];
    setCapturedSizeMb(0);
    setElapsedSec(0);

    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          frameRate: { ideal: 30, max: 60 },
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: audioMode !== 'muted'
      });

      let micStream: MediaStream | null = null;
      if (audioMode === 'system_plus_mic') {
        try {
          micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch {
          micStream = null;
        }
      }

      // Build Video Pipeline (HDR/Darkness fix + Web Worker ticker prevents minimize throttling)
      let finalVideoTrack: MediaStreamTrack = displayStream.getVideoTracks()[0];
      let worker: Worker | null = null;
      let workerUrl: string | null = null;
      let hiddenSrcVideo: HTMLVideoElement | null = null;

      if (enableHdrSrgbFix && finalVideoTrack) {
        const settings = finalVideoTrack.getSettings();
        const width = settings.width || 1920;
        const height = settings.height || 1080;

        hiddenSrcVideo = document.createElement('video');
        hiddenSrcVideo.muted = true;
        hiddenSrcVideo.playsInline = true;
        hiddenSrcVideo.srcObject = new MediaStream([finalVideoTrack]);
        await hiddenSrcVideo.play();

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d', { alpha: false });

        workerUrl = createWebWorkerTickerUrl(30);
        worker = new Worker(workerUrl);
        worker.onmessage = () => {
          if (!ctx || !hiddenSrcVideo || hiddenSrcVideo.readyState < 2) return;
          ctx.filter = 'brightness(115%) contrast(106%)';
          ctx.drawImage(hiddenSrcVideo, 0, 0, width, height);
        };
        worker.postMessage('start');

        const canvasStream = canvas.captureStream(30);
        finalVideoTrack = canvasStream.getVideoTracks()[0];
      }

      // Build WASAPI-safe Audio Pipeline (Rule 3: NEVER force 44100 sampleRate!)
      let finalAudioTrack: MediaStreamTrack | null = null;
      let audioCtx: AudioContext | null = null;
      const sysAudioTrack = displayStream.getAudioTracks()[0] || null;
      const micAudioTrack = micStream?.getAudioTracks()[0] || null;

      if (audioMode === 'system_raw') {
        // Direct raw system track without routing through AudioContext
        finalAudioTrack = sysAudioTrack;
      } else if (audioMode === 'system_plus_mic' && (sysAudioTrack || micAudioTrack)) {
        if (sysAudioTrack && !micAudioTrack) {
          finalAudioTrack = sysAudioTrack;
        } else {
          // Mix in native OS AudioContext + connect GainNode(0) to destination + await resume()
          audioCtx = new AudioContext();
          audioSampleRateRef.current = audioCtx.sampleRate;
          await audioCtx.resume();
          const dest = audioCtx.createMediaStreamDestination();

          if (sysAudioTrack) {
            const sysSrc = audioCtx.createMediaStreamSource(new MediaStream([sysAudioTrack]));
            sysSrc.connect(dest);
          }
          if (micAudioTrack) {
            const micSrc = audioCtx.createMediaStreamSource(new MediaStream([micAudioTrack]));
            micSrc.connect(dest);
          }

          // Zero-gain anchor to destination guarantees Chromium/WebView2 pumps audio frames continuously
          const silentGain = audioCtx.createGain();
          silentGain.gain.value = 0;
          dest.connect(silentGain);
          silentGain.connect(audioCtx.destination);

          finalAudioTrack = dest.stream.getAudioTracks()[0];
        }
      }

      const combinedTracks: MediaStreamTrack[] = [finalVideoTrack];
      if (finalAudioTrack) combinedTracks.push(finalAudioTrack);
      const outputStream = new MediaStream(combinedTracks);

      if (previewVideoRef.current) {
        previewVideoRef.current.srcObject = outputStream;
        previewVideoRef.current.muted = true;
        previewVideoRef.current.play().catch(() => {});
      }

      // Optional parallel PCM recorder buffer for 16-bit WAV extraction
      if (finalAudioTrack && typeof AudioContext !== 'undefined') {
        try {
          const wavCtx = audioCtx || new AudioContext();
          audioSampleRateRef.current = wavCtx.sampleRate;
          await wavCtx.resume();
          const srcNode = wavCtx.createMediaStreamSource(new MediaStream([finalAudioTrack]));
          const procNode = wavCtx.createScriptProcessor(4096, 1, 1);
          const muteNode = wavCtx.createGain();
          muteNode.gain.value = 0;
          procNode.onaudioprocess = (ev) => {
            if (recorderRef.current?.state === 'recording') {
              pcmSamplesRef.current.push(new Float32Array(ev.inputBuffer.getChannelData(0)));
            }
          };
          srcNode.connect(procNode);
          procNode.connect(muteNode);
          muteNode.connect(wavCtx.destination);
        } catch {
          // Non-fatal; video recording continues cleanly
        }
      }

      const mimeType = selectBestRecorderMimeType();
      setActiveMimeType(mimeType);

      const recorder = new MediaRecorder(outputStream, {
        mimeType,
        videoBitsPerSecond: bitrateBps
      });
      recorderRef.current = recorder;

      const sessionTag = `owj_class_${new Date().toISOString().replace(/[:.]/g, '-')}`;
      await clearIdbRecordingChunks().catch(() => {});

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
          const totalBytes = chunksRef.current.reduce((acc, b) => acc + b.size, 0);
          setCapturedSizeMb(Number((totalBytes / (1024 * 1024)).toFixed(2)));
          saveRecordingChunkToIdb(sessionTag, mimeType, ev.data).catch(() => {});
        }
      };

      const cleanupAll = () => {
        if (worker) {
          worker.postMessage('stop');
          worker.terminate();
        }
        if (workerUrl) URL.revokeObjectURL(workerUrl);
        if (hiddenSrcVideo) hiddenSrcVideo.srcObject = null;
        displayStream.getTracks().forEach((t) => t.stop());
        micStream?.getTracks().forEach((t) => t.stop());
        if (audioCtx && audioCtx.state !== 'closed') {
          audioCtx.close().catch(() => {});
        }
        if (previewVideoRef.current) previewVideoRef.current.srcObject = null;
      };
      cleanupRef.current = cleanupAll;

      displayStream.getVideoTracks()[0]?.addEventListener('ended', () => {
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          recorderRef.current.stop();
        }
      });

      recorder.onstop = () => {
        cleanupAll();
        setRecordingState('idle');
        const finalBlob = new Blob(chunksRef.current, { type: mimeType });
        setLastRecordedBlob(finalBlob);
      };

      recorder.start(1500);
      setRecordingState('recording');
    } catch (err: unknown) {
      cleanupRef.current?.();
      setRecordingState('idle');
      setErrorMsg(
        err instanceof Error
          ? `امکان شروع ضبط نبود: ${err.message}`
          : 'کاربر مجوز اشتراک صفحه را لغو کرد یا دستگاه ضبط در دسترس نیست.'
      );
    }
  };

  const handleStopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
  };

  const handleSaveVideoToDisk = async (blobToSave: Blob, mime: string) => {
    const ext = mime.includes('mp4') ? 'mp4' : 'webm';
    const filename = `OWJ_Class_${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.${ext}`;
    setSaveProgress(0);
    setErrorMsg(null);
    try {
      const res = await saveBlobToUserDevice(blobToSave, filename, (pct) => {
        setSaveProgress(pct);
      });
      if (res.savedPath) {
        setLastSavedPath(res.savedPath);
      }
      await clearIdbRecordingChunks().catch(() => {});
      setRecoveredBackup(null);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'خطا در ذخیره‌سازی فایل ویدیو');
    } finally {
      window.setTimeout(() => setSaveProgress(null), 1500);
    }
  };

  const handleSaveWavAudio = async () => {
    if (!pcmSamplesRef.current.length) return;
    const totalLen = pcmSamplesRef.current.reduce((acc, a) => acc + a.length, 0);
    const merged = new Float32Array(totalLen);
    let offset = 0;
    for (const part of pcmSamplesRef.current) {
      merged.set(part, offset);
      offset += part.length;
    }
    const wavBlob = encodePcm16WavBlob(merged, audioSampleRateRef.current, 1);
    const filename = `OWJ_Class_Audio_${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.wav`;
    setSaveProgress(0);
    const res = await saveBlobToUserDevice(wavBlob, filename, (pct) => setSaveProgress(pct));
    if (res.savedPath) setLastSavedPath(res.savedPath);
    window.setTimeout(() => setSaveProgress(null), 1500);
  };

  return (
    <div className="space-y-5">
      {/* Crash Recovery Banner (IndexedDB) */}
      {recoveredBackup && recordingState === 'idle' && (
        <div className="p-4 rounded-[12px] bg-[var(--cpai-warning-bg)] border border-[var(--cpai-warning-border)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[14px] text-[var(--cpai-warning-text)]">
            <RotateCcw className="w-5 h-5 shrink-0" />
            <span>
              <strong>بازیابی خودکار ضدکرش:</strong> یک فایل ضبط ناتمام از جلسه قبل ({(recoveredBackup.blob.size / (1024 * 1024)).toFixed(2)} MB) در IndexedDB پیدا شد.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSaveVideoToDisk(recoveredBackup.blob, recoveredBackup.mimeType)}
              className="px-3.5 py-1.5 rounded-[10px] bg-[var(--cpai-primary)] text-white text-[13px] font-semibold cursor-pointer"
            >
              ذخیره فایل بازیابی‌شده
            </button>
            <button
              type="button"
              onClick={async () => {
                await clearIdbRecordingChunks().catch(() => {});
                setRecoveredBackup(null);
              }}
              className="p-1.5 rounded-lg border border-[var(--cpai-border)] text-[var(--cpai-muted)] hover:text-[var(--cpai-error)] cursor-pointer"
              title="حذف فایل پشتیبان"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Controls Card */}
        <div className="lg:col-span-5 p-5 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] space-y-4">
          <div className="flex items-center gap-2 text-[18px] font-bold text-[var(--cpai-text)]">
            <Video className="w-5 h-5 text-[var(--cpai-primary)] shrink-0" />
            <span>تنظیمات ضبط استودیویی کلاس</span>
          </div>

          <div className="space-y-3 text-[14px]">
            <div>
              <label className="block font-semibold text-[var(--cpai-text)] mb-1">
                کیفیت و بیت‌ریت صریح تصویر
              </label>
              <select
                value={bitrateBps}
                disabled={recordingState === 'recording'}
                onChange={(e) => setBitrateBps(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] text-[var(--cpai-text)]"
              >
                {RECORDER_VIDEO_BITRATE_PRESETS.map((p) => (
                  <option key={p.id} value={p.bps}>
                    {p.labelFa}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[var(--cpai-text)] mb-1">
                ورودی صدا (سازگار با WASAPI ویندوز)
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'system_plus_mic', label: 'صدای سیستم + میکروفون مدرس (میکس ضدقطع)', icon: Mic },
                  { id: 'system_raw', label: 'فقط صدای سیستم (ترک خام بدون AudioContext)', icon: Volume2 },
                  { id: 'muted', label: 'فقط تصویر (بدون صدا)', icon: Monitor }
                ].map((opt) => {
                  const IconComp = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={recordingState === 'recording'}
                      onClick={() => setAudioMode(opt.id as AudioCaptureMode)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-[10px] border text-start text-[13.5px] font-medium cursor-pointer transition-colors ${
                        audioMode === opt.id
                          ? 'bg-[var(--cpai-primary-soft)] border-[var(--cpai-primary)] text-[var(--cpai-primary-strong)]'
                          : 'bg-[var(--cpai-bg)] border-[var(--cpai-border)] text-[var(--cpai-text)]'
                      }`}
                    >
                      <IconComp className="w-4 h-4 shrink-0" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-bg)] cursor-pointer">
              <input
                type="checkbox"
                checked={enableHdrSrgbFix}
                disabled={recordingState === 'recording'}
                onChange={(e) => setEnableHdrSrgbFix(e.target.checked)}
                className="mt-1 accent-[#0F7B6C]"
              />
              <div className="text-[13.5px] leading-relaxed">
                <div className="font-semibold text-[var(--cpai-text)]">
                  فیلتر رفع تاریکی HDR ویندوز + تیکر Web Worker
                </div>
                <div className="text-[var(--cpai-muted)]">
                  عبور تصویر از Canvas استاندارد sRGB با روشنایی ۱۱۵٪ و جلوگیری از افت فریم هنگام Minimize.
                </div>
              </div>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {recordingState === 'idle' ? (
              <button
                type="button"
                onClick={handleStartRecording}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-[10px] bg-rose-600 hover:bg-rose-700 text-white text-[14.5px] font-semibold cursor-pointer"
              >
                <Radio className="w-4 h-4" />
                <span>شروع ضبط کلاس</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStopRecording}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-[10px] bg-slate-900 hover:bg-slate-800 text-white text-[14.5px] font-semibold cursor-pointer"
              >
                <Square className="w-4 h-4 fill-white" />
                <span>توقف ضبط ({formatDuration(elapsedSec)})</span>
              </button>
            )}
          </div>

          {errorMsg && (
            <div className="p-3 rounded-[10px] bg-[var(--cpai-error-bg)] border border-[var(--cpai-error-border)] text-[var(--cpai-error)] text-[13.5px] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Live Preview & Chunked Save Card */}
        <div className="lg:col-span-7 p-5 rounded-[12px] bg-[var(--cpai-surface)] border border-[var(--cpai-border)] shadow-[var(--cpai-shadow)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[18px] font-bold text-[var(--cpai-text)]">
              پیش‌نمایش زنده و خروجی ضدکرش
            </div>
            <div className="flex items-center gap-2 text-[13px] tabular-nums">
              {recordingState === 'recording' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-700 font-bold">
                  <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
                  <span>REC · {formatDuration(elapsedSec)}</span>
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] text-[var(--cpai-muted)] font-mono">
                {capturedSizeMb} MB
              </span>
            </div>
          </div>

          <div className="aspect-video w-full rounded-[12px] bg-slate-950 border border-[var(--cpai-border)] overflow-hidden flex items-center justify-center">
            <video
              ref={previewVideoRef}
              className="w-full h-full object-contain"
              playsInline
              muted
            />
          </div>

          {lastRecordedBlob && recordingState === 'idle' && (
            <div className="p-4 rounded-[12px] bg-[var(--cpai-bg)] border border-[var(--cpai-border)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                <span className="font-bold text-[var(--cpai-text)]">
                  فایل ضبط آماده ذخیره‌سازی ({(lastRecordedBlob.size / (1024 * 1024)).toFixed(2)} MB)
                </span>
                <span dir="ltr" className="text-[12.5px] font-mono text-[var(--cpai-muted)]">
                  {activeMimeType || lastRecordedBlob.type}
                </span>
              </div>

              {saveProgress !== null && (
                <div className="w-full h-2.5 rounded-full bg-[var(--cpai-surface-subtle)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--cpai-primary)] transition-all duration-150"
                    style={{ width: `${saveProgress}%` }}
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSaveVideoToDisk(lastRecordedBlob, activeMimeType || lastRecordedBlob.type)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[var(--cpai-primary)] hover:bg-[var(--cpai-primary-strong)] text-white text-[14px] font-semibold cursor-pointer"
                >
                  <HardDriveDownload className="w-4 h-4" />
                  <span>ذخیره ویدیو (Chunked IPC در دسکتاپ)</span>
                </button>

                {pcmSamplesRef.current.length > 0 && (
                  <button
                    type="button"
                    onClick={handleSaveWavAudio}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-[var(--cpai-border)] bg-[var(--cpai-surface)] hover:border-[var(--cpai-primary)] text-[var(--cpai-text)] text-[14px] font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[var(--cpai-primary)]" />
                    <span>استخراج صوت خالص (WAV 16-bit)</span>
                  </button>
                )}

                {lastSavedPath && (
                  <button
                    type="button"
                    onClick={() => tauriOpenFolderForFile(lastSavedPath)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-[13px] font-semibold cursor-pointer"
                  >
                    <FolderOpen className="w-4 h-4" />
                    <span>باز کردن پوشه فایل</span>
                  </button>
                )}
              </div>

              {lastSavedPath && (
                <div className="text-[13px] text-[var(--cpai-success-text)] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span dir="ltr" className="font-mono break-all">
                    {lastSavedPath}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
