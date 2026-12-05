import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Minus,
  Move,
  Sparkles,
  X
} from 'lucide-react';
import {
  dispatchOpenModuleTool,
  getOrbitalToolGroups,
  ModuleToolItem
} from '../../data/moduleToolsRegistry';
import { Language } from '../../types/cpmai';
import {
  clampDialPosition,
  computeAngleDeltaDeg,
  computeOrbitalNodeCoords,
  getOrbitalNodeAtAngle,
  shortestAngleTarget
} from '../../utils/orbitalDialMath';
import { ToolBrandLogo } from './ToolBrandLogo';

export type OrbitalToolCategoryId = 'ai' | 'workspace' | 'module' | 'engineering';

interface AiToolsRadialModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  tools: ModuleToolItem[];
  moduleKey?: string;
  moduleTitle?: string;
}

const DIAL_SIZE = 256;
const DIAL_CENTER = DIAL_SIZE / 2;
const ORBIT_RADIUS = 90;
const SPOKE_INNER_R = 45;
const SPOKE_OUTER_R = 68;
const PANEL_WIDTH = 276;
const PANEL_APPROX_HEIGHT = 368;
const ORB_SIZE = 56;
const WHEEL_THROTTLE_MS = 110;

function getCenteredDialCoords(): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 24, y: 24 };
  const rawX = Math.round((window.innerWidth - PANEL_WIDTH) / 2);
  const rawY = Math.round((window.innerHeight - PANEL_APPROX_HEIGHT) / 2);
  return clampDialPosition(
    rawX,
    rawY,
    PANEL_WIDTH,
    PANEL_APPROX_HEIGHT,
    window.innerWidth,
    window.innerHeight
  );
}

/**
 * Frameless Hollow Floating Orbital Dial (transparent click-through canvas + dual-stroke SVG +
 * synchronized counter-rotating tool nodes + non-passive mouse wheel + Move/Spin/Click gestures).
 * Includes dedicated category suites for all major AI Platforms AND all 8 Google Workspace apps,
 * plus the active lesson's own tools and engineering/code utilities.
 */
export const AiToolsRadialModal: React.FC<AiToolsRadialModalProps> = ({
  isOpen,
  onClose,
  lang,
  tools,
  moduleKey,
  moduleTitle
}) => {
  const isFa = lang === 'fa';

  const groups = useMemo(
    () => getOrbitalToolGroups(moduleKey, moduleTitle),
    [moduleKey, moduleTitle]
  );

  const categories = useMemo(
    () => [
      {
        id: 'ai' as const,
        labelFa: 'هوش مصنوعی',
        labelEn: 'AI Tools',
        items: groups.aiTools
      },
      {
        id: 'workspace' as const,
        labelFa: 'ورک‌اسپیس گوگل',
        labelEn: 'Workspace',
        items: groups.workspaceTools
      },
      {
        id: 'module' as const,
        labelFa: 'این درس',
        labelEn: 'This Lesson',
        items: groups.moduleTools.length > 0 ? groups.moduleTools : tools.slice(0, 8)
      },
      {
        id: 'engineering' as const,
        labelFa: 'ساخت و کد',
        labelEn: 'Code & Data',
        items: groups.engineeringTools
      }
    ],
    [groups, tools]
  );

  const [activeCategory, setActiveCategory] = useState<OrbitalToolCategoryId>('ai');
  const activeItems = useMemo(() => {
    const found = categories.find((c) => c.id === activeCategory);
    return found && found.items.length > 0 ? found.items : groups.aiTools;
  }, [activeCategory, categories, groups.aiTools]);

  const [selectedToolId, setSelectedToolId] = useState<string>(
    () => activeItems[0]?.id || 'chatgpt'
  );
  const [hoveredToolId, setHoveredToolId] = useState<string | null>(null);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [pos, setPos] = useState<{ x: number; y: number }>(() => getCenteredDialCoords());
  const [isMoving, setIsMoving] = useState<boolean>(false);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [wheelAngleDeg, setWheelAngleDeg] = useState<number>(0);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const dialAreaRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLButtonElement | null>(null);
  const wheelAngleRef = useRef<number>(wheelAngleDeg);
  wheelAngleRef.current = wheelAngleDeg;

  const isMinimizedRef = useRef<boolean>(isMinimized);
  isMinimizedRef.current = isMinimized;

  const lastWheelAtRef = useRef<number>(0);
  const wasOpenRef = useRef<boolean>(false);

  const moveState = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    onClickIfStationary?: () => void;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origX: 24,
    origY: 24
  });

  const spinState = useRef<{
    active: boolean;
    moved: boolean;
    centerX: number;
    centerY: number;
    startX: number;
    startY: number;
    lastAngle: number;
    clickedTool?: ModuleToolItem;
  }>({
    active: false,
    moved: false,
    centerX: 0,
    centerY: 0,
    startX: 0,
    startY: 0,
    lastAngle: 0
  });

  const stepDeg = activeItems.length > 0 ? 360 / activeItems.length : 45;

  // Keep selectedToolId valid whenever switching category or module
  useEffect(() => {
    if (activeItems.length === 0) return;
    const stillPresent = activeItems.some((item) => item.id === selectedToolId);
    if (!stillPresent) {
      setSelectedToolId(activeItems[0].id);
      setWheelAngleDeg(0);
    }
  }, [activeItems, selectedToolId]);

  // Reset hovered state and place dial cleanly on open
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      setHoveredToolId(null);
      setIsMinimized(false);
      setPos(getCenteredDialCoords());
    } else if (!isOpen) {
      wasOpenRef.current = false;
      setHoveredToolId(null);
    }
  }, [isOpen]);

  // Esc closes cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Shortest-path sync when active selection changes outside manual drag
  useEffect(() => {
    if (!isOpen || spinState.current.active || activeItems.length === 0) return;
    const idx = activeItems.findIndex((i) => i.id === selectedToolId);
    if (idx >= 0) {
      setWheelAngleDeg((prev) => shortestAngleTarget(-idx * stepDeg, prev));
    }
  }, [isOpen, selectedToolId, activeItems, stepDeg]);

  const snapAndSelectByAngle = useCallback(
    (angleDeg: number) => {
      if (activeItems.length === 0) return;
      const { node, snappedAngle } = getOrbitalNodeAtAngle(angleDeg, activeItems);
      setWheelAngleDeg(snappedAngle);
      setSelectedToolId(node.id);
    },
    [activeItems]
  );

  const rotateBySteps = useCallback(
    (deltaSteps: -1 | 1) => {
      if (activeItems.length === 0) return;
      const currentIdx = Math.max(
        0,
        activeItems.findIndex((t) => t.id === selectedToolId)
      );
      const nextIdx =
        (((currentIdx + deltaSteps) % activeItems.length) + activeItems.length) %
        activeItems.length;
      const nextTool = activeItems[nextIdx];
      setSelectedToolId(nextTool.id);
      setWheelAngleDeg((prev) => shortestAngleTarget(-nextIdx * stepDeg, prev));
    },
    [activeItems, selectedToolId, stepDeg]
  );

  // Global non-interfering window listeners for Move Drag, Spin Drag, and Viewport Clamping
  useEffect(() => {
    if (!isOpen) return;

    const getBounds = () => {
      if (isMinimizedRef.current) {
        const w = orbRef.current?.offsetWidth || ORB_SIZE;
        const h = orbRef.current?.offsetHeight || ORB_SIZE;
        return { w, h };
      }
      const w = panelRef.current?.offsetWidth || PANEL_WIDTH;
      const h = panelRef.current?.offsetHeight || PANEL_APPROX_HEIGHT;
      return { w, h };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (moveState.current.active) {
        const dx = e.clientX - moveState.current.startX;
        const dy = moveState.current.startY - e.clientY;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
          moveState.current.moved = true;
        }
        if (moveState.current.moved) {
          const { w, h } = getBounds();
          setPos(
            clampDialPosition(
              moveState.current.origX + dx,
              moveState.current.origY + dy,
              w,
              h,
              window.innerWidth,
              window.innerHeight
            )
          );
        }
        return;
      }

      if (spinState.current.active) {
        const dist = Math.hypot(
          e.clientX - spinState.current.startX,
          e.clientY - spinState.current.startY
        );
        if (dist > 6) {
          spinState.current.moved = true;
        }

        const currentAngle =
          (Math.atan2(
            e.clientY - spinState.current.centerY,
            e.clientX - spinState.current.centerX
          ) *
            180) /
          Math.PI;
        const deltaDeg = computeAngleDeltaDeg(spinState.current.lastAngle, currentAngle);
        spinState.current.lastAngle = currentAngle;

        if (spinState.current.moved) {
          const next = wheelAngleRef.current + deltaDeg;
          wheelAngleRef.current = next;
          setWheelAngleDeg(next);
        }
      }
    };

    const onPointerUp = () => {
      if (moveState.current.active) {
        const { moved, onClickIfStationary } = moveState.current;
        moveState.current.active = false;
        moveState.current.moved = false;
        setIsMoving(false);
        if (!moved && onClickIfStationary) {
          onClickIfStationary();
        }
      }

      if (spinState.current.active) {
        const { moved, clickedTool } = spinState.current;
        spinState.current.active = false;
        spinState.current.moved = false;
        setIsSpinning(false);

        if (moved) {
          snapAndSelectByAngle(wheelAngleRef.current);
        } else if (clickedTool) {
          const idx = activeItems.findIndex((i) => i.id === clickedTool.id);
          if (idx >= 0) {
            setWheelAngleDeg((prev) => shortestAngleTarget(-idx * stepDeg, prev));
          }
          setSelectedToolId(clickedTool.id);
          dispatchOpenModuleTool(clickedTool);
        }
      }
    };

    const onResize = () => {
      const { w, h } = getBounds();
      setPos((p) =>
        clampDialPosition(p.x, p.y, w, h, window.innerWidth, window.innerHeight)
      );
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);
    };
  }, [isOpen, activeItems, snapAndSelectByAngle, stepDeg]);

  // Native Non-Passive Mouse Wheel on Dial Area (never scrolls page underneath)
  useEffect(() => {
    const el = dialAreaRef.current;
    if (!isOpen || isMinimized || !el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      if (now - lastWheelAtRef.current < WHEEL_THROTTLE_MS) return;
      lastWheelAtRef.current = now;
      const dir: -1 | 1 = e.deltaY >= 0 ? 1 : -1;
      rotateBySteps(dir);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [isOpen, isMinimized, rotateBySteps]);

  if (!isOpen) return null;

  const activeTool =
    activeItems.find((i) => i.id === selectedToolId) || activeItems[0];
  const displayTool =
    activeItems.find((i) => i.id === hoveredToolId) || activeTool;

  const startMove = (
    e: React.PointerEvent<HTMLElement>,
    onClickIfStationary?: () => void
  ) => {
    e.preventDefault();
    e.stopPropagation();
    moveState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      onClickIfStationary
    };
    setIsMoving(true);
  };

  const startSpin = (
    e: React.PointerEvent<Element>,
    clickedTool?: ModuleToolItem
  ) => {
    const rect = dialAreaRef.current?.getBoundingClientRect();
    if (!rect) return;
    e.preventDefault();
    e.stopPropagation();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    spinState.current = {
      active: true,
      moved: false,
      centerX: cx,
      centerY: cy,
      startX: e.clientX,
      startY: e.clientY,
      lastAngle:
        (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI,
      clickedTool
    };
    setIsSpinning(true);
  };

  const spinTransition = isSpinning
    ? 'none'
    : 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)';

  return (
    <>
      {/* Desktop & Tablet (>= 640px): Frameless Hollow Floating Orbital Dial OR 56px Minimized Orb */}
      {isMinimized ? (
        <button
          ref={orbRef}
          type="button"
          data-testid="ai-tools-orbital-minimized-orb"
          onPointerDown={(e) => startMove(e, () => setIsMinimized(false))}
          style={{ left: `${pos.x}px`, bottom: `${pos.y}px` }}
          title={
            isFa
              ? 'ابزارهای هوش مصنوعی و ورک‌اسپیس گوگل (کلیک برای باز کردن · بکشید برای جابه‌جایی)'
              : 'AI & Google Workspace Dial (click to expand, drag to move)'
          }
          aria-label={isFa ? 'باز کردن ویجت دایره‌ای ابزارها' : 'Expand orbital tools dial'}
          className={`no-print fixed z-40 hidden sm:flex w-[56px] h-[56px] rounded-full bg-[#071928]/92 backdrop-blur-md border-2 border-dashed border-[#38BDF8]/85 hover:border-amber-400 text-white shadow-xl flex-col items-center justify-center touch-none select-none transition-colors ${
            isMoving ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {displayTool ? (
            <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-2xs">
              <ToolBrandLogo toolId={displayTool.id} className="w-4 h-4" />
            </span>
          ) : (
            <Sparkles className="w-4.5 h-4.5 text-sky-300" aria-hidden="true" />
          )}
          <span className="text-[10px] font-bold text-amber-300 leading-none mt-1 tabular-nums">
            {activeItems.length}
          </span>
        </button>
      ) : (
        <div
          ref={panelRef}
          dir="rtl"
          role="region"
          aria-label={isFa ? 'کنترلر دایره‌ای ابزارهای هوش مصنوعی و ورک‌اسپیس گوگل' : 'Orbital AI & Workspace Tools Dial'}
          data-testid="ai-tools-radial-modal"
          style={{ left: `${pos.x}px`, bottom: `${pos.y}px` }}
          className="no-print fixed z-40 hidden sm:flex w-[276px] select-none pointer-events-none flex-col items-center gap-2 animate-fadeIn"
        >
          {/* Floating Dial Area (Empty white spaces pass clicks & wheel through to lesson underneath) */}
          <div
            ref={dialAreaRef}
            data-testid="ai-tools-radial-desktop"
            style={{ width: `${DIAL_SIZE}px`, height: `${DIAL_SIZE}px` }}
            className="relative flex items-center justify-center touch-none"
          >
            {/* Top-Right Satellite: Drag Handle (Move Dial Anywhere on Page) */}
            <button
              type="button"
              data-testid="ai-tools-dial-move-btn"
              onPointerDown={(e) => startMove(e)}
              title={isFa ? 'جابه‌جایی دایره روی صفحه' : 'Drag to move dial'}
              aria-label={isFa ? 'جابه‌جایی دایره' : 'Move dial'}
              className={`pointer-events-auto absolute top-1 right-1 z-30 w-7 h-7 rounded-full bg-[#071928]/90 backdrop-blur-md border border-dashed border-[#38BDF8]/70 hover:border-amber-400 text-sky-300 hover:text-amber-300 flex items-center justify-center shadow-md touch-none transition-colors ${
                isMoving ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <Move className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {/* Top-Left Satellites: Minimize & Close */}
            <div className="absolute top-1 left-1 z-30 flex items-center gap-1.5">
              <button
                type="button"
                data-testid="ai-tools-dial-minimize-btn"
                onClick={() => setIsMinimized(true)}
                title={isFa ? 'جمع‌کردن به گوی شناور' : 'Minimize to floating orb'}
                aria-label={isFa ? 'کوچک‌کردن' : 'Minimize'}
                className="pointer-events-auto w-7 h-7 rounded-full bg-[#071928]/90 backdrop-blur-md border border-dashed border-white/35 hover:border-sky-400 text-slate-200 hover:text-white flex items-center justify-center shadow-md cursor-pointer transition-colors"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                data-testid="ai-tools-radial-close"
                onClick={onClose}
                title={isFa ? 'بستن (Esc)' : 'Close (Esc)'}
                aria-label={isFa ? 'بستن منوی ابزارها' : 'Close orbital tools'}
                className="pointer-events-auto w-7 h-7 rounded-full bg-[#071928]/90 backdrop-blur-md border border-dashed border-white/35 hover:border-rose-400 text-slate-200 hover:text-rose-300 flex items-center justify-center shadow-md cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Hollow SVG Ring Layer (Pointer Events Strictly Limited to Ring Stroke) */}
            <svg
              viewBox={`0 0 ${DIAL_SIZE} ${DIAL_SIZE}`}
              className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            >
              <defs>
                <filter
                  id="toolOrbitalDialShadow"
                  x="-25%"
                  y="-25%"
                  width="150%"
                  height="150%"
                >
                  <feDropShadow
                    dx="0"
                    dy="1"
                    stdDeviation="1.6"
                    floodColor="#071928"
                    floodOpacity="0.55"
                  />
                </filter>
              </defs>

              {/* Invisible 36px Stroke Hit-Ring (Spins on drag; hollow gaps pass clicks through) */}
              <circle
                cx={DIAL_CENTER}
                cy={DIAL_CENTER}
                r={ORBIT_RADIUS}
                fill="none"
                stroke="transparent"
                strokeWidth="36"
                style={{ pointerEvents: 'stroke' }}
                onPointerDown={(e) => startSpin(e)}
                className={isSpinning ? 'cursor-grabbing' : 'cursor-grab'}
              />

              {/* Fixed 12 o'clock Golden Selection Marker */}
              <polygon
                points={`${DIAL_CENTER},19 ${DIAL_CENTER - 5.5},9 ${DIAL_CENTER + 5.5},9`}
                fill="#F59E0B"
                stroke="#071928"
                strokeWidth="1"
                filter="url(#toolOrbitalDialShadow)"
              />

              {/* Rotating Dual-Stroke Orbit & Radial Spokes */}
              <g
                filter="url(#toolOrbitalDialShadow)"
                style={{
                  transform: `rotate(${wheelAngleDeg}deg)`,
                  transformOrigin: `${DIAL_CENTER}px ${DIAL_CENTER}px`,
                  transition: spinTransition
                }}
              >
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={ORBIT_RADIUS + 20}
                  fill="none"
                  stroke="#0284C7"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="2 6"
                />
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={ORBIT_RADIUS}
                  fill="none"
                  stroke="#0B253A"
                  strokeOpacity="0.45"
                  strokeWidth="3.2"
                  strokeDasharray="5 5"
                />
                <circle
                  cx={DIAL_CENTER}
                  cy={DIAL_CENTER}
                  r={ORBIT_RADIUS}
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.95"
                  strokeWidth="1.6"
                  strokeDasharray="5 5"
                />

                {activeItems.map((tool, i) => {
                  const coords = computeOrbitalNodeCoords(
                    i,
                    activeItems.length,
                    DIAL_CENTER,
                    ORBIT_RADIUS,
                    SPOKE_INNER_R,
                    SPOKE_OUTER_R
                  );
                  const isSpokeActive =
                    tool.id === displayTool?.id || tool.id === activeTool?.id;
                  return (
                    <g key={tool.id}>
                      <line
                        x1={coords.x1}
                        y1={coords.y1}
                        x2={coords.x2}
                        y2={coords.y2}
                        stroke="#0B253A"
                        strokeOpacity="0.45"
                        strokeWidth="3.2"
                        strokeDasharray="4 4"
                      />
                      <line
                        x1={coords.x1}
                        y1={coords.y1}
                        x2={coords.x2}
                        y2={coords.y2}
                        stroke={isSpokeActive ? '#FBBF24' : '#38BDF8'}
                        strokeOpacity="0.95"
                        strokeWidth="1.6"
                        strokeDasharray="4 4"
                      />
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Peripheral Rotating Nodes with Synchronized Counter-Rotation */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                transform: `rotate(${wheelAngleDeg}deg)`,
                transition: spinTransition
              }}
            >
              {activeItems.map((tool, i) => {
                const coords = computeOrbitalNodeCoords(
                  i,
                  activeItems.length,
                  DIAL_CENTER,
                  ORBIT_RADIUS,
                  SPOKE_INNER_R,
                  SPOKE_OUTER_R
                );
                const isSelected = tool.id === activeTool?.id;
                const isHovered = tool.id === hoveredToolId;

                return (
                  <button
                    key={tool.id}
                    type="button"
                    data-testid={`radial-tool-btn-${tool.id}`}
                    style={{ left: `${coords.nx}px`, top: `${coords.ny}px` }}
                    onPointerDown={(e) => startSpin(e, tool)}
                    onMouseEnter={() => setHoveredToolId(tool.id)}
                    onMouseLeave={() =>
                      setHoveredToolId((cur) => (cur === tool.id ? null : cur))
                    }
                    onFocus={() => setHoveredToolId(tool.id)}
                    onBlur={() =>
                      setHoveredToolId((cur) => (cur === tool.id ? null : cur))
                    }
                    aria-label={`${isFa ? tool.nameFa : tool.nameEn} — ${isFa ? tool.descFa : tool.descEn}`}
                    title={`${isFa ? tool.nameFa : tool.nameEn}: ${isFa ? tool.descFa : tool.descEn}`}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-[42px] h-[42px] rounded-full bg-[#071928]/92 backdrop-blur-md border-[1.5px] border-dashed flex items-center justify-center shadow-lg touch-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isHovered || isSelected
                        ? 'border-amber-400 ring-2 ring-amber-400/35'
                        : 'border-[#38BDF8]/85 hover:border-amber-300'
                    } ${isSpinning ? 'cursor-grabbing' : 'cursor-pointer'}`}
                  >
                    <div
                      className="flex items-center justify-center pointer-events-none"
                      style={{
                        transform: `rotate(${-wheelAngleDeg}deg)`,
                        transition: spinTransition
                      }}
                    >
                      <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-2xs">
                        <ToolBrandLogo toolId={tool.id} className="w-[18px] h-[18px]" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Central Core Hub (Stationary Click = Launch Snapped Tool | Drag = Move Dial) */}
            {displayTool && (
              <button
                type="button"
                data-testid="ai-tools-radial-center"
                onPointerDown={(e) =>
                  startMove(e, () => dispatchOpenModuleTool(displayTool))
                }
                title={
                  isFa
                    ? `باز کردن ${displayTool.nameFa} (یا بکشید برای جابه‌جایی دایره)`
                    : `Open ${displayTool.nameEn} (or drag to move dial)`
                }
                aria-label={isFa ? `باز کردن ${displayTool.nameFa}` : `Open ${displayTool.nameEn}`}
                className={`pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[82px] h-[82px] rounded-full bg-[#071928]/95 backdrop-blur-md border-2 border-dashed border-amber-400 hover:border-amber-300 text-white flex flex-col items-center justify-center px-1.5 text-center shadow-xl touch-none transition-colors ${
                  isMoving ? 'cursor-grabbing' : 'cursor-pointer'
                }`}
              >
                <span className="w-6.5 h-6.5 rounded-full bg-white flex items-center justify-center shadow-2xs shrink-0 mb-1">
                  <ToolBrandLogo toolId={displayTool.id} className="w-4 h-4" />
                </span>
                <span className="text-[11px] font-bold text-amber-300 leading-tight whitespace-normal break-words max-w-[68px]">
                  {isFa ? displayTool.nameEn : displayTool.nameEn}
                </span>
              </button>
            )}
          </div>

          {/* Bottom Frosted Capsule: Prev / Active Name + 1-Line Desc + Launch / Next */}
          {displayTool && (
            <div
              data-testid="ai-tools-dial-capsule"
              className="pointer-events-auto w-full rounded-full bg-[#071928]/92 backdrop-blur-md border border-dashed border-[#38BDF8]/75 px-2.5 py-1.5 shadow-xl flex items-center justify-between gap-2 text-white"
            >
              <button
                type="button"
                data-testid="ai-tools-dial-prev-btn"
                onClick={() => rotateBySteps(-1)}
                aria-label={isFa ? 'ابزار قبلی' : 'Previous tool'}
                title={isFa ? 'ابزار قبلی' : 'Previous tool'}
                className="w-7 h-7 rounded-full border border-white/20 hover:border-amber-400 hover:text-amber-300 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                {isFa ? (
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                data-testid="ai-tools-dial-launch-btn"
                onClick={() => dispatchOpenModuleTool(displayTool)}
                className="min-w-0 flex-1 text-center cursor-pointer group px-1"
                title={isFa ? `باز کردن ${displayTool.nameFa}` : `Open ${displayTool.nameEn}`}
              >
                <div className="flex items-center justify-center gap-1 text-[13px] font-bold text-amber-300 group-hover:text-amber-200 leading-snug">
                  <span className="whitespace-normal break-words">
                    {isFa ? displayTool.nameFa : displayTool.nameEn}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
                </div>
                <div className="text-[12px] text-slate-200 leading-snug whitespace-normal break-words">
                  {isFa ? displayTool.descFa : displayTool.descEn}
                </div>
              </button>

              <button
                type="button"
                data-testid="ai-tools-dial-next-btn"
                onClick={() => rotateBySteps(1)}
                aria-label={isFa ? 'ابزار بعدی' : 'Next tool'}
                title={isFa ? 'ابزار بعدی' : 'Next tool'}
                className="w-7 h-7 rounded-full border border-white/20 hover:border-amber-400 hover:text-amber-300 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                {isFa ? (
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          )}

          {/* Bottom Mode Pills (Zero Enclosing Frame Box): Switch AI, Google Workspace, This Lesson, Code */}
          <div
            role="tablist"
            aria-label={isFa ? 'دسته‌بندی ابزارها' : 'Tool categories'}
            data-testid="ai-tools-dial-mode-pills"
            className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5"
          >
            {categories.map((cat) => {
              const selected = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`ai-tools-cat-pill-${cat.id}`}
                  onClick={() => {
                    setHoveredToolId(null);
                    setActiveCategory(cat.id);
                    if (cat.items[0]) {
                      setSelectedToolId(cat.items[0].id);
                      setWheelAngleDeg(0);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-full bg-[#071928]/88 backdrop-blur-md border border-dashed text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-md ${
                    selected
                      ? 'border-amber-400 text-amber-300'
                      : 'border-[#38BDF8]/60 text-sky-100 hover:border-amber-300 hover:text-white'
                  }`}
                >
                  {isFa ? cat.labelFa : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile (< 640px): Clean Floating List with AI & Google Workspace Category Pills */}
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-label={isFa ? 'ابزارهای هوش مصنوعی و ورک‌اسپیس گوگل' : 'AI & Workspace Tools'}
        data-testid="ai-tools-radial-mobile-list"
        className="no-print fixed inset-x-3 bottom-3 z-50 sm:hidden rounded-[12px] bg-[#071928]/95 backdrop-blur-md border border-dashed border-[#38BDF8]/70 shadow-2xl overflow-hidden flex flex-col max-h-[78vh] text-white"
      >
        <div className="px-4 py-3 border-b border-white/15 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="text-[14px] font-bold">
              {isFa ? 'ابزارهای هوش مصنوعی و گوگل' : 'AI & Google Tools'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isFa ? 'بستن' : 'Close'}
            className="w-8 h-8 rounded-full border border-dashed border-white/30 text-slate-200 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-3 py-2 border-b border-white/10 flex flex-wrap gap-1.5 shrink-0">
          {categories.map((cat) => {
            const selected = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2.5 py-1 rounded-full border border-dashed text-[12px] font-semibold cursor-pointer ${
                  selected
                    ? 'border-amber-400 text-amber-300 bg-white/10'
                    : 'border-[#38BDF8]/50 text-sky-100'
                }`}
              >
                {isFa ? cat.labelFa : cat.labelEn}
              </button>
            );
          })}
        </div>

        <ul className="divide-y divide-white/10 overflow-y-auto p-2">
          {activeItems.map((tool) => (
            <li key={tool.id}>
              <button
                type="button"
                onClick={() => {
                  dispatchOpenModuleTool(tool);
                  onClose();
                }}
                className="w-full p-2.5 rounded-[10px] hover:bg-white/10 flex items-center gap-3 text-start cursor-pointer transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ToolBrandLogo toolId={tool.id} className="w-5 h-5" />
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-[14px] font-bold text-amber-200 leading-snug">
                    {isFa ? tool.nameFa : tool.nameEn}
                  </div>
                  <div className="text-[13px] text-slate-200 leading-snug">
                    {isFa ? tool.descFa : tool.descEn}
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
