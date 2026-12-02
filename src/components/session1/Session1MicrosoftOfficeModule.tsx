import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  FileSpreadsheet,
  Globe,
  Play,
  Sparkles,
  Terminal
} from 'lucide-react';
import { Language } from '../../types/cpmai';
import { DisciplineId, EngineeringRoleId, IndustryTrackId } from '../../types/industryTrack';
import { FocusedModuleDeck, FocusedModuleDeckStep } from '../learning/FocusedModuleDeck';
import { CopyableCodeBox, CopyableCodeChip } from '../learning/RichTextAndCode';
import { getWorkspaceAdaptation } from '../../utils/workspaceContextAdaptation';
import { ActiveContextBanner, AiPromptActionCard } from './ActiveContextBanner';

interface Session1MicrosoftOfficeModuleProps {
  lang: Language;
  industryTrack: IndustryTrackId;
  disciplineId?: DisciplineId;
  roleId?: EngineeringRoleId;
  onLoadToSandbox: (prompt: string) => void;
  onOpenDisciplineModal?: () => void;
}

const FULL_VBA_EVM_CODE = `Option Explicit

' ---------- تبدیل کد یونیکد به متن فارسی ----------
Private Function U(codes As String) As String
    Dim p() As String, i As Long
    p = Split(codes, " ")
    For i = 0 To UBound(p)
        U = U & ChrW(CLng("&H" & p(i)))
    Next i
End Function

Private Function Q(codes As String) As String
    Q = Chr(34) & U(codes) & Chr(34)
End Function

' ---------- نام‌ها ----------
Private Function NameData() As String
    NameData = U("062F 0627 062F 0647")                 ' داده
End Function

Private Function NameReport() As String
    NameReport = U("06AF 0632 0627 0631 0634 0020 0645 062F 06CC 0631 06CC 062A 06CC")  ' گزارش مدیریتی
End Function

' ---------- ۱) ساخت شیت داده ----------
Sub BuildDataSheet()
    Dim ws As Worksheet, r As Long, st As String

    Application.DisplayAlerts = False
    On Error Resume Next
    ThisWorkbook.Worksheets(NameData()).Delete
    On Error GoTo 0
    Application.DisplayAlerts = True

    Set ws = ThisWorkbook.Worksheets.Add(Before:=ThisWorkbook.Worksheets(1))
    ws.Name = NameData()

    ws.Range("A1:N1").Value = Array( _
        U("0628 0633 062A 0647 0020 06A9 0627 0631 06CC"), _
        "BAC", _
        U("067E 06CC 0634 0631 0641 062A 0020 0628 0631 0646 0627 0645 0647 200C 0627 06CC"), _
        U("067E 06CC 0634 0631 0641 062A 0020 0648 0627 0642 0639 06CC"), _
        "AC", "PV", "EV", "CPI", "SPI", _
        U("0648 0636 0639 06CC 062A"), _
        "EAC", "ETC", "VAC", "TCPI")

    ws.Range("A2:E2").Value = Array(U("062D 0641 0627 0631 06CC"), 400, 1, 1, 420)
    ws.Range("A3:E3").Value = Array(U("0633 0627 0632 0647"), 600, 0.8, 0.7, 450)
    ws.Range("A4:E4").Value = Array(U("0646 0635 0628"), 300, 0.5, 0.4, 140)
    ws.Range("A5:E5").Value = Array(U("062A 0623 0633 06CC 0633 0627 062A"), 500, 0.3, 0.3, 140)
    ws.Range("A6:E6").Value = Array(U("0645 062D 0648 0637 0647 200C 0633 0627 0632 06CC"), 200, 0.2, 0.1, 30)

    st = Q("0628 062D 0631 0627 0646 06CC") & ",IF(MIN(H#,I#)<1," & _
         Q("0647 0634 062F 0627 0631") & "," & Q("0633 0627 0644 0645") & "))"

    For r = 2 To 6
        ws.Cells(r, "F").Formula = "=B" & r & "*C" & r
        ws.Cells(r, "G").Formula = "=B" & r & "*D" & r
        ws.Cells(r, "H").Formula = "=G" & r & "/E" & r
        ws.Cells(r, "I").Formula = "=G" & r & "/F" & r
        ws.Cells(r, "J").Formula = "=IF(MIN(H" & r & ",I" & r & ")<0.9," & Replace(st, "#", CStr(r))
        ws.Cells(r, "K").Formula = "=B" & r & "/H" & r                  ' EAC
        ws.Cells(r, "L").Formula = "=K" & r & "-E" & r                  ' ETC
        ws.Cells(r, "M").Formula = "=B" & r & "-K" & r                  ' VAC
        ws.Cells(r, "N").Formula = "=IF(B" & r & "-E" & r & "<=0,""N/A"",(B" & r & "-G" & r & ")/(B" & r & "-E" & r & "))"  ' TCPI
    Next r

    ws.Range("C2:D6").NumberFormat = "0%"
    ws.Range("H2:I6").NumberFormat = "0.00"
    ws.Range("K2:M6").NumberFormat = "#,##0"
    ws.Range("N2:N6").NumberFormat = "0.00"
    With ws.Range("A1:N1")
        .Font.Bold = True
        .Interior.Color = RGB(221, 235, 247)
    End With
    ws.Columns("A:N").AutoFit

    ' رنگ‌بندی وضعیت
    With ws.Range("J2:J6")
        .FormatConditions.Delete
        .FormatConditions.Add(xlCellValue, xlEqual, "=" & Q("0628 062D 0631 0627 0646 06CC")).Interior.Color = RGB(255, 199, 206)
        .FormatConditions.Add(xlCellValue, xlEqual, "=" & Q("0647 0634 062F 0627 0631")).Interior.Color = RGB(255, 235, 156)
        .FormatConditions.Add(xlCellValue, xlEqual, "=" & Q("0633 0627 0644 0645")).Interior.Color = RGB(198, 239, 206)
    End With

    ws.DisplayRightToLeft = True
End Sub

' ---------- ۲) نمودار ستونی CPI و SPI ----------
Sub AddChart()
    Dim ws As Worksheet, co As ChartObject

    On Error Resume Next
    Set ws = ThisWorkbook.Worksheets(NameData())
    On Error GoTo 0
    If ws Is Nothing Then
        BuildDataSheet
        Set ws = ThisWorkbook.Worksheets(NameData())
    End If

    For Each co In ws.ChartObjects
        co.Delete
    Next co

    Set co = ws.ChartObjects.Add(ws.Range("A12").Left, ws.Range("A12").Top, 520, 280)
    co.Name = "chtCPI_SPI"
    With co.Chart
        .ChartType = xlColumnClustered
        .SetSourceData ws.Range("A1:A6,H1:I6")
        .HasTitle = True
        .ChartTitle.Text = "CPI / SPI"
        .HasLegend = True
        .Legend.Position = xlLegendPositionBottom
        .Axes(xlValue).MinimumScale = 0
    End With
End Sub

' ---------- ۳) گزارش بسته‌های بحرانی ----------
Sub CriticalReport()
    Dim wsSrc As Worksheet, wsDst As Worksheet
    Dim lastRow As Long, r As Long, outRow As Long

    On Error Resume Next
    Set wsSrc = ThisWorkbook.Worksheets(NameData())
    On Error GoTo 0
    If wsSrc Is Nothing Then
        BuildDataSheet
        Set wsSrc = ThisWorkbook.Worksheets(NameData())
    End If

    On Error Resume Next
    Set wsDst = ThisWorkbook.Worksheets(NameReport())
    On Error GoTo 0
    If wsDst Is Nothing Then
        Set wsDst = ThisWorkbook.Worksheets.Add(After:=wsSrc)
        wsDst.Name = NameReport()
    Else
        wsDst.Cells.Clear
    End If

    wsDst.Range("A1:N1").Value = wsSrc.Range("A1:N1").Value
    wsDst.Range("A1:N1").Font.Bold = True
    wsDst.DisplayRightToLeft = True

    lastRow = wsSrc.Cells(wsSrc.Rows.Count, "A").End(xlUp).Row
    outRow = 2

    For r = 2 To lastRow
        If Application.WorksheetFunction.Count(wsSrc.Range("H" & r & ":I" & r)) = 2 Then
            If Application.WorksheetFunction.Min(wsSrc.Range("H" & r & ":I" & r)) < 0.9 Then
                wsDst.Range("A" & outRow & ":N" & outRow).Value = _
                    wsSrc.Range("A" & r & ":N" & r).Value
                outRow = outRow + 1
            End If
        End If
    Next r

    wsDst.Range("C2:D" & outRow).NumberFormat = "0%"
    wsDst.Range("H2:I" & outRow).NumberFormat = "0.00"
    wsDst.Range("K2:M" & outRow).NumberFormat = "#,##0"
    wsDst.Range("N2:N" & outRow).NumberFormat = "0.00"
    wsDst.Columns("A:N").AutoFit
    wsDst.Activate

    MsgBox (outRow - 2) & " " & U("0628 0633 062A 0647 0020 0628 062D 0631 0627 0646 06CC"), vbInformation
End Sub

' ---------- ۴) دکمه ----------
Sub AddReportButton()
    Dim ws As Worksheet, shp As Shape, btn As Object

    On Error Resume Next
    Set ws = ThisWorkbook.Worksheets(NameData())
    On Error GoTo 0
    If ws Is Nothing Then
        BuildDataSheet
        Set ws = ThisWorkbook.Worksheets(NameData())
    End If

    For Each shp In ws.Shapes
        If shp.Name = "btnCriticalReport" Then shp.Delete
    Next shp

    Set btn = ws.Buttons.Add(ws.Range("A9").Left, ws.Range("A9").Top, 200, 36)
    btn.Name = "btnCriticalReport"
    btn.Caption = U("06AF 0632 0627 0631 0634 0020 0628 0633 062A 0647 200C 0647 0627 06CC 0020 0628 062D 0631 0627 0646 06CC")
    btn.OnAction = "CriticalReport"
    ws.Activate
End Sub

' ---------- ۵) راه‌اندازی کامل ----------
Sub SetupAll()
    BuildDataSheet
    AddReportButton
    AddChart
    ThisWorkbook.Worksheets(NameData()).Activate
End Sub`;

const PYTHON_WINDOWS_CMDS = `pip install openpyxl python-docx python-pptx
python evm_report.py
python evm_slides.py

# با فایل دلخواه (مسیر فارسی یا فاصله‌دار را داخل گیومه بگذارید):
python evm_report.py "داده من.xlsx" "گزارش.docx"
python evm_slides.py "داده من.xlsx" "ارائه.pptx"

# باز کردن خروجی:
start EVM_Report.docx`;

const PYTHON_METRICS_CORE = `def metrics(name, bac, pp, ap, ac):
    pv, ev = bac * pp, bac * ap
    cpi = ev / ac if ac > 0 else None
    spi = ev / pv if pv > 0 else None
    eac = bac / cpi if cpi else None
    low = min(x for x in (cpi, spi) if x is not None)
    status = "cr" if low < 0.9 else "wn" if low < 1 else "ok"
    ...`;

export const Session1MicrosoftOfficeModule: React.FC<Session1MicrosoftOfficeModuleProps> = ({
  lang,
  industryTrack,
  disciplineId,
  roleId = 'technical_engineer',
  onLoadToSandbox,
  onOpenDisciplineModal
}) => {
  const isFa = lang === 'fa';
  const ctx = getWorkspaceAdaptation(industryTrack, disciplineId, roleId);

  const steps: FocusedModuleDeckStep[] = [
    {
      id: 's1-2-roadmap-evm',
      title: isFa
        ? 'نقشه راه ابزارهای آفیس، مبانی EVM و داده تمرین با پاسخ‌نامه'
        : 'Office Automation Roadmap, EVM Fundamentals & Answer Key',
      category: isFa ? 'مایکروسافت آفیس و EVM' : 'Excel & EVM Foundation',
      subtitle: isFa
        ? `۶۰ دقیقه · پیش از ورود به گوگل ورک‌اسپیس · منطبق با ${ctx.disciplineShortFa} (${ctx.roleShortFa})`
        : `60 min · Before Google Workspace · Tailored to ${ctx.disciplineShortFa}`,
      content: (
        <div className="space-y-5 text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2 text-xs sm:text-sm">
            <div className="font-bold text-[#1f5163] dark:text-[#6fb3c6]">
              چرا قبل از گوگل ورک‌اسپیس سراغ اکسل دسکتاپ، VBA، جاوااسکریپت و پایتون می‌رویم؟
            </div>
            <p className="text-[var(--cpai-muted)] leading-relaxed">
              در فضای واقعی سازمان‌ها (از{' '}
              <strong className="text-[var(--cpai-text)]">{ctx.profile.orgUnitFa}</strong> تا پروژه‌های کلان)، هنوز بخش بزرگی از
              داده‌ها داخل فایل‌های آفیس و اکسل دسکتاپ تولید می‌شوند. در این ماژول از یک تمرین واقعی{' '}
              <strong className="text-[var(--cpai-text)]">ارزش کسب‌شده (EVM)</strong> شروع می‌کنیم، منطق آن را با فرمول،{' '}
              <strong className="text-[var(--cpai-text)]">VBA</strong>،{' '}
              <strong className="text-[var(--cpai-text)]">جاوااسکریپت</strong> و{' '}
              <strong className="text-[var(--cpai-text)]">پایتون</strong> خودکار می‌کنیم و در پایان هر گام می‌بینیم چطور با یک{' '}
              <strong className="text-[var(--cpai-text)]">مدل زبانی (AI)</strong> همین اسکریپت‌ها را در چند ثانیه بسازیم و خطایابی
              کنیم — و سپس در ماژول‌های ۱-۳ تا ۱-۶ همین منطق را به{' '}
              <strong className="text-[var(--cpai-text)]">گوگل ورک‌اسپیس</strong> منتقل می‌نماییم.
            </p>
          </div>

          {/* ۱. نقشه راه ۵ ابزار و قاعده انتخاب */}
          <div className="space-y-2.5">
            <h4 className="font-extrabold text-sm sm:text-base text-[var(--cpai-text)] flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-[#1f5163] dark:text-[#6fb3c6] shrink-0" />
              <span>۱. نقشه راه ۵ مرحله‌ای ابزارهای آفیس و قاعده انتخاب</span>
            </h4>
            <div className="overflow-x-auto rounded-xl border border-[var(--cpai-border)]">
              <table className="w-full text-xs sm:text-sm text-right border-collapse">
                <thead className="bg-[var(--cpai-surface-subtle)] border-b border-[var(--cpai-border)] text-[var(--cpai-text)]">
                  <tr>
                    <th className="p-2.5">مرحله</th>
                    <th className="p-2.5">ابزار</th>
                    <th className="p-2.5">کار</th>
                    <th className="p-2.5">اینترنت</th>
                    <th className="p-2.5">سطح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--cpai-border)]">
                  <tr>
                    <td className="p-2.5 font-mono font-bold">۱</td>
                    <td className="p-2.5 font-semibold">فرمول‌های اکسل</td>
                    <td className="p-2.5">محاسبه PV, EV, CPI, SPI و وضعیت</td>
                    <td className="p-2.5">خیر</td>
                    <td className="p-2.5">مقدماتی</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold">۲</td>
                    <td className="p-2.5 font-semibold">VBA (ماکرو)</td>
                    <td className="p-2.5">ساخت شیت، گزارش بحرانی، دکمه، نمودار</td>
                    <td className="p-2.5">خیر</td>
                    <td className="p-2.5">متوسط</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold">۳</td>
                    <td className="p-2.5 font-semibold">HTML + جاوااسکریپت</td>
                    <td className="p-2.5">صفحه آفلاین تعاملی برای کلاس</td>
                    <td className="p-2.5">خیر</td>
                    <td className="p-2.5">متوسط</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold">۴</td>
                    <td className="p-2.5 font-semibold">Office Scripts / Add-in</td>
                    <td className="p-2.5">جاوااسکریپت داخل اکسل آنلاین / M365</td>
                    <td className="p-2.5 font-bold text-amber-700 dark:text-amber-300">بله</td>
                    <td className="p-2.5">پیشرفته</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-mono font-bold">۵</td>
                    <td className="p-2.5 font-semibold">Python</td>
                    <td className="p-2.5">اکسل ← گزارش Word ← ارائه PowerPoint</td>
                    <td className="p-2.5">فقط برای نصب</td>
                    <td className="p-2.5">متوسط</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]">
                <strong className="block text-[var(--cpai-text)]">اکسل دسکتاپ معمولی</strong>
                <span className="text-[var(--cpai-muted)]">خودکارسازی مستقیم ← VBA</span>
              </div>
              <div className="p-3 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]">
                <strong className="block text-[var(--cpai-text)]">نمایش بدون نصب اکسل</strong>
                <span className="text-[var(--cpai-muted)]">در کلاس یا مرورگر ← HTML آفلاین</span>
              </div>
              <div className="p-3 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]">
                <strong className="block text-[var(--cpai-text)]">خروجی Word و PowerPoint</strong>
                <span className="text-[var(--cpai-muted)]">تولید اسناد از اکسل ← Python</span>
              </div>
              <div className="p-3 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]">
                <strong className="block text-[var(--cpai-text)]">اکسل آنلاین / M365</strong>
                <span className="text-[var(--cpai-muted)]">اتصال ابری ← Office Scripts</span>
              </div>
            </div>
          </div>

          {/* ۲. مفاهیم و فرمول‌های EVM + نکات تفسیری */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm sm:text-base text-[var(--cpai-text)]">
              ۲. مفاهیم پایه EVM، شاخص‌ها و نکات تفسیری کلاس
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
                <div className="font-bold text-[#1f5163] dark:text-[#6fb3c6]">سه کمیت پایه و فرمول بسته‌ها</div>
                <ul className="space-y-1 text-[var(--cpai-muted)] leading-relaxed">
                  <li>
                    <strong className="text-[var(--cpai-text)]">PV (ارزش برنامه‌ای):</strong> بودجه کاری که تا امروز باید انجام
                    می‌شد (<CopyableCodeChip value="PV = BAC × پیشرفت برنامه‌ای" />)
                  </li>
                  <li>
                    <strong className="text-[var(--cpai-text)]">EV (ارزش کسب‌شده):</strong> بودجه کاری که واقعاً انجام شده (
                    <CopyableCodeChip value="EV = BAC × پیشرفت واقعی" />)
                  </li>
                  <li>
                    <strong className="text-[var(--cpai-text)]">AC (هزینه واقعی):</strong> پولی که واقعاً خرج شده است.
                  </li>
                </ul>
                <div className="pt-1 border-t border-[var(--cpai-border)] text-xs">
                  <strong>معیار وضعیت (کمینه CPI و SPI):</strong> زیر <CopyableCodeChip value="0.9" /> ={' '}
                  <span className="text-rose-600 dark:text-rose-400 font-bold">بحرانی</span> · بین{' '}
                  <CopyableCodeChip value="0.9" /> و <CopyableCodeChip value="1" /> ={' '}
                  <span className="text-amber-600 dark:text-amber-400 font-bold">هشدار</span> · ۱ یا بیشتر ={' '}
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">سالم</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1.5">
                <div className="font-bold text-emerald-700 dark:text-emerald-400">شاخص‌ها و پیش‌بینی‌ها</div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                  <div>
                    <CopyableCodeChip value="CV = EV − AC" /> منفی = خرج بیشتر از ارزش
                  </div>
                  <div>
                    <CopyableCodeChip value="SV = EV − PV" /> منفی = عقب از برنامه
                  </div>
                  <div>
                    <CopyableCodeChip value="CPI = EV / AC" /> زیر ۱ = خروج هزینه از کنترل
                  </div>
                  <div>
                    <CopyableCodeChip value="SPI = EV / PV" /> زیر ۱ = عقب‌افتادگی زمانی
                  </div>
                  <div>
                    <CopyableCodeChip value="EAC = BAC / CPI" /> برآورد هزینه نهایی
                  </div>
                  <div>
                    <CopyableCodeChip value="ETC = EAC − AC" /> هزینه باقی‌مانده
                  </div>
                  <div>
                    <CopyableCodeChip value="VAC = BAC − EAC" /> منفی = کسری بودجه نهایی
                  </div>
                  <div>
                    <CopyableCodeChip value="TCPI = (BAC−EV)/(BAC−AC)" /> بازدهی لازم ادامه
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1.5 text-xs sm:text-sm">
              <div className="font-bold text-amber-800 dark:text-amber-300">۳ نکته تفسیری کلیدی که در کلاس بحث می‌شود:</div>
              <ul className="space-y-1 text-[var(--cpai-text)] leading-relaxed">
                <li>
                  • <strong>هزینه کمتر از برنامه همیشه خبر خوب نیست:</strong> بسته «نصب» AC=140 دارد، اما چون کار هم کمتر انجام
                  شده، CPI آن <CopyableCodeChip value="0.86" /> (بحرانی) است؛ هزینه پایین گاهی یعنی کار کند پیش می‌رود.
                </li>
                <li>
                  • <strong>تله AC ≥ BAC در TCPI:</strong> وقتی هزینه واقعی از کل بودجه (BAC) بیشتر شود، مخرج TCPI صفر یا منفی و
                  بی‌معنی می‌شود (در «حفاری» AC=420 &gt; BAC=400 پس <CopyableCodeChip value="N/A" /> نمایش می‌دهیم).
                </li>
                <li>
                  • <strong>تفاوت جمع EAC بسته‌ها با کل پروژه:</strong> فرمول <CopyableCodeChip value="EAC = BAC / CPI" /> ادامه روند
                  فعلی را فرض می‌گیرد و جمع EAC بسته‌ها (حدود ۲٬۱۸۰) با EAC کل پروژه (۲٬۱۲۶) برابر نیست چون CPI کل پروژه میانگین
                  وزنی است.
                </li>
              </ul>
            </div>
          </div>

          {/* ۳. داده مرجع پاسخ‌نامه + تطبیق دیسیپلین/رده کاربر */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl border border-[var(--cpai-border)] bg-[var(--cpai-surface)] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-xs sm:text-sm text-[var(--cpai-text)]">
                  داده مبنا و پاسخ‌نامه کنترلی (BAC کل = ۲٬۰۰۰ میلیون تومان)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold">
                  Answer Key
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] sm:text-xs text-right border-collapse">
                  <thead className="bg-[var(--cpai-surface-subtle)] border-b border-[var(--cpai-border)]">
                    <tr>
                      <th className="p-1.5">بسته (معادل در {ctx.disciplineShortFa})</th>
                      <th className="p-1.5">BAC</th>
                      <th className="p-1.5">برنامه/واقعی</th>
                      <th className="p-1.5">AC</th>
                      <th className="p-1.5">CPI</th>
                      <th className="p-1.5">SPI</th>
                      <th className="p-1.5">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--cpai-border)]">
                    {[
                      { orig: 'حفاری', bac: 400, p: '100%/100%', ac: 420, cpi: '0.95', spi: '1.00', st: 'هشدار', cls: 'text-amber-600' },
                      { orig: 'سازه', bac: 600, p: '80%/70%', ac: 450, cpi: '0.93', spi: '0.88', st: 'بحرانی', cls: 'text-rose-600 font-bold' },
                      { orig: 'نصب', bac: 300, p: '50%/40%', ac: 140, cpi: '0.86', spi: '0.80', st: 'بحرانی', cls: 'text-rose-600 font-bold' },
                      { orig: 'تأسیسات', bac: 500, p: '30%/30%', ac: 140, cpi: '1.07', spi: '1.00', st: 'سالم', cls: 'text-emerald-600' },
                      { orig: 'محوطه‌سازی', bac: 200, p: '20%/10%', ac: 30, cpi: '0.67', spi: '0.50', st: 'بحرانی', cls: 'text-rose-600 font-bold' }
                    ].map((row, idx) => (
                      <tr key={row.orig}>
                        <td className="p-1.5">
                          <span className="font-semibold">{row.orig}</span>{' '}
                          <span className="text-[10px] text-[var(--cpai-muted)]">
                            ({ctx.profile.evmPackages[idx]?.nameFa})
                          </span>
                        </td>
                        <td className="p-1.5 font-mono">{row.bac}</td>
                        <td className="p-1.5 font-mono">{row.p}</td>
                        <td className="p-1.5 font-mono">{row.ac}</td>
                        <td className="p-1.5 font-mono">{row.cpi}</td>
                        <td className="p-1.5 font-mono">{row.spi}</td>
                        <td className={`p-1.5 ${row.cls}`}>{row.st}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--cpai-surface-subtle)] text-[11px] font-mono text-center" dir="ltr">
                Total Project: PV=1220 | EV=1110 | AC=1180 | CV=-70 | SV=-110 | CPI=0.941 | SPI=0.910 | EAC=2126 | VAC=-126 | TCPI=1.085
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-[#1f5163]/30 bg-[#1f5163]/[0.04] space-y-2 text-xs sm:text-sm">
              <div className="font-bold text-[#1f5163] dark:text-[#6fb3c6]">
                ترجمه این تمرین برای «{ctx.disciplineShortFa}» در رده «{ctx.roleShortFa}»
              </div>
              <p className="text-[var(--cpai-muted)] leading-relaxed">
                در بافت <strong className="text-[var(--cpai-text)]">{ctx.profile.orgUnitFa}</strong>، جای ۵ بسته عمومی بالا از همین ۵
                بسته تخصصی دیسیپلین شما استفاده کنید تا هنگام تمرین با AI و اکسل خروجی مستقیماً برای{' '}
                <strong className="text-[var(--cpai-text)]">{ctx.roleDeliverableFa}</strong> قابل استفاده باشد:
              </p>
              <ul className="space-y-1 text-xs text-[var(--cpai-text)]">
                {ctx.profile.evmPackages.map((pkg, idx) => (
                  <li key={pkg.nameFa} className="flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg bg-[var(--cpai-surface)] border border-[var(--cpai-border)]">
                    <span>
                      {idx + 1}. {pkg.nameFa}
                    </span>
                    <span dir="ltr" className="font-mono text-[11px] text-[var(--cpai-muted)]">
                      BAC {pkg.bac} · Plan {Math.round(pkg.planPct * 100)}% · Act {Math.round(pkg.actualPct * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
              <div className="text-[11px] text-[var(--cpai-muted)] pt-1">
                <strong>زاویه تصمیم این رده:</strong> {ctx.roleTone.roleDecisionLensFa}
              </div>
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`محاسبه، تحلیل تفسیری و کشف تله‌های EVM در ${ctx.disciplineShortFa}`}
            description="به‌جای محاسبه دستی یا صرفاً عددگرفتن از اکسل، خروجی جدول ۵ بسته بالا را به مدل زبانی بدهید تا تمام شاخص‌ها (از جمله تله AC>BAC و تفسیر هزینه پایینِ کند) را متناسب با رده شما تحلیل کند."
            prompt={ctx.aiPrompts.s1_2_evm_calc}
            badge="AI EVM Analyst"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'فهم دستی EVM (به‌ویژه تله AC > BAC در TCPI و تفاوت هزینه کمتر با بهره‌وری پایین) مقدم بر اسکریپت‌نویسی است؛ بعد از آن AI تمام فرمول‌ها و تفسیرها را در چند ثانیه می‌سازد.'
    },
    {
      id: 's1-2-vba-macros',
      title: isFa ? 'بخش اول مایکروسافت: VBA (ماکرو اکسل)، یونیکد فارسی و ساخت ماکرو با AI' : 'Excel VBA Macros & AI Generation',
      category: isFa ? 'VBA در اکسل دسکتاپ' : 'Desktop Excel VBA',
      subtitle: isFa
        ? 'آماده‌سازی، کد کامل ۵ ماکرو، خطاهای رایج و ۶ قاعده پرامپت‌نویسی VBA'
        : '5 macros with Persian Unicode safety, error table & AI prompting rules',
      content: (
        <div className="space-y-5 text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--cpai-text)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-[#1f5163] dark:text-[#6fb3c6]">۱. آماده‌سازی و اجرا در اکسل دسکتاپ</div>
              <ol className="list-decimal list-inside space-y-1 text-[var(--cpai-muted)] leading-relaxed">
                <li>
                  تب <CopyableCodeChip value="Developer" /> را فعال کنید: <CopyableCodeChip value="File ← Options ← Customize Ribbon" />.
                </li>
                <li>
                  با <CopyableCodeChip value="Alt + F11" /> ویرایشگر VBA را باز کرده و <CopyableCodeChip value="Insert ← Module" /> بزنید (کد را داخل Module بگذارید، نه داخل شیت).
                </li>
                <li>
                  فایل را با فرمت <CopyableCodeChip value=".xlsm" /> ذخیره کنید (در <CopyableCodeChip value=".xlsx" /> ماکرو پاک می‌شود) و روی نوار زرد <CopyableCodeChip value="Enable Content" /> بزنید.
                </li>
                <li>
                  اجرا: <CopyableCodeChip value="Debug ← Compile VBAProject" />، سپس <CopyableCodeChip value="Developer ← Macros ← SetupAll ← Run" /> و کلیک روی دکمه ساخته‌شده (انتظار: ۳ بسته بحرانی «سازه»، «نصب» و «محوطه‌سازی»).
                </li>
              </ol>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-emerald-700 dark:text-emerald-400">۲. ساختار ۵ ماکرو و راز فارسی در VBA</div>
              <ul className="space-y-1 text-[var(--cpai-muted)] text-xs">
                <li>
                  <CopyableCodeChip value="BuildDataSheet" />: ساخت شیت «داده» با فرمول‌ها و رنگ‌بندی شرطی
                </li>
                <li>
                  <CopyableCodeChip value="AddChart" />: رسم نمودار ستونی CPI و SPI
                </li>
                <li>
                  <CopyableCodeChip value="CriticalReport" />: انتقال فقط مقادیر ردیف‌های بحرانی (&lt;0.9) به «گزارش مدیریتی»
                </li>
                <li>
                  <CopyableCodeChip value="AddReportButton" /> و <CopyableCodeChip value="SetupAll" />: ساخت دکمه و اجرای یکجا
                </li>
              </ul>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-[var(--cpai-text)]">
                <strong>نکته مهم فارسی:</strong> ویرایشگر VBA هنگام paste حروف فارسی را خراب می‌کند؛ در کد زیر همه متن‌های فارسی با کد یونیکد و تابع کمکی <CopyableCodeChip value="U / ChrW" /> نوشته شده‌اند تا کد تماماً انگلیسی بماند ولی خروجی اکسل فارسی دیده شود.
              </div>
            </div>
          </div>

          <CopyableCodeBox
            code={FULL_VBA_EVM_CODE}
            title="EVM_Automation_Module.bas — کد کامل ۵ ماکرو VBA (با پشتیبانی یونیکد فارسی)"
            badge="Excel VBA"
            dir="ltr"
            lang={lang}
            maxHeightClass="max-h-80"
            copyLabel="کپی کد کامل VBA"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl border border-[var(--cpai-border)] bg-[var(--cpai-surface)] space-y-2">
              <div className="font-bold text-sm text-[var(--cpai-text)]">توضیح مفاهیم کلیدی کد</div>
              <ul className="space-y-1 text-[var(--cpai-muted)] leading-relaxed">
                <li><CopyableCodeChip value="Option Explicit" />: اجباری‌کردن تعریف متغیر برای کشف فوری غلط املایی</li>
                <li><CopyableCodeChip value="On Error Resume Next" /> / <CopyableCodeChip value="If ws Is Nothing" />: بررسی ایمن وجود شیت</li>
                <li><CopyableCodeChip value="Cells(Rows.Count, &quot;A&quot;).End(xlUp).Row" />: آخرین ردیف پر ستون A (مثل Ctrl+↑)</li>
                <li><CopyableCodeChip value="WorksheetFunction.Count(...) = 2" />: اطمینان از عددی‌بودن هر دو ستون H و I</li>
                <li><CopyableCodeChip value=".Value = .Value" />: انتقال <strong>فقط مقدار</strong> (بدون بهم‌ریختن ارجاع فرمول‌ها)</li>
                <li><CopyableCodeChip value="ws.Buttons.Add(...) / .OnAction" />: ساخت دکمه و اتصال به ماکرو</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--cpai-border)] bg-[var(--cpai-surface)] space-y-2">
              <div className="font-bold text-sm text-[var(--cpai-text)]">جدول خطاهای رایج VBA و رفع سریع</div>
              <div className="max-h-56 overflow-y-auto space-y-1.5 text-[11px]">
                {[
                  ['Sub or Function not defined', 'کد ناقص paste شده ← هر ۵ ماکرو + توابع U و Q در یک Module + Compile'],
                  ['Subscript out of range', 'اختلاف نام شیت (فاصله یا ی/ي عربی) ← استفاده از NameData / NameReport'],
                  ['ماکرو در لیست نیست', 'فایل .xlsx است یا کد در شیت رفته ← ذخیره .xlsm و انتقال به Module'],
                  ['متن فارسی خراب شد', 'ادیتور VBA یونیکد مستقیم نمی‌گیرد ← استفاده از U("...") و ChrW'],
                  ['گزارش صفر یا آینه‌ای است', 'H و I عدد نیستند (#DIV/0!) یا شیت RTL است ← بررسی داده / جابه‌جایی دکمه'],
                  ['داده‌هایم پاک شد / TCPI=N/A', 'SetupAll شیت را می‌سازد (فقط CriticalReport بزنید)؛ AC>=BAC طبیعی است']
                ].map(([err, fix]) => (
                  <div key={err} className="p-2 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]">
                    <span className="font-bold text-rose-700 dark:text-rose-300">{err}: </span>
                    <span className="text-[var(--cpai-muted)]">{fix}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2 text-xs sm:text-sm">
            <div className="font-bold text-[var(--cpai-text)]">۶ قاعده طلایی نوشتن ماکرو با هوش مصنوعی</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-[var(--cpai-muted)]">
              <div>۱. نام شیت‌ها، ستون‌ها و ردیف شروع را دقیق بگویید تا AI حدس نزند.</div>
              <div>۲. مرحله‌ای جلو بروید (اول نسخه ساده، بعد رنگ‌بندی، بعد نمودار).</div>
              <div>۳. متن عین خطا + خط زردشده را به AI بدهید.</div>
              <div>۴. بخواهید کد را خط‌به‌خط توضیح دهد تا منطقش را بفهمید.</div>
              <div>۵. خروجی را با پاسخ‌نامه دستی بسنجید.</div>
              <div>۶. قبل از تغییر بزرگ از فایل نسخه پشتیبان بگیرید.</div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <AiPromptActionCard
              lang={lang}
              title={`تولید ماکرو VBA سفارشی برای ${ctx.disciplineShortFa}`}
              description="با این پرامپت آماده، ماکروی گزارش بحرانی و رنگ‌بندی را دقیقاً متناسب با نام شیت و ستون‌های واحد خودتان بسازید."
              prompt={ctx.aiPrompts.s1_2_vba_gen}
              badge="VBA Generator Prompt"
              onLoadToSandbox={onLoadToSandbox}
            />
            <AiPromptActionCard
              lang={lang}
              title="پرامپت خطایابی هوشمند ماکرو VBA"
              description="هر وقت خط زرد شد یا ارور داد، متن دقیق ارور و خط زردشده را داخل این قالب بگذارید تا AI اصلاحش کند."
              prompt={ctx.aiPrompts.s1_2_vba_debug}
              badge="VBA Debug Prompt"
              onLoadToSandbox={onLoadToSandbox}
            />
          </div>
        </div>
      ),
      takeaway:
        'برای اکسل دسکتاپ آفلاین، VBA بهترین مسیر است — و کلید تولید کد بی‌خطا با AI این است که ساختار ستون‌ها و ردیف شروع را دقیق بدهید و برای فارسی از تابع یونیکد ChrW بخواهید.'
    },
    {
      id: 's1-2-javascript-office',
      title: isFa ? 'بخش دوم: جاوااسکریپت (صفحه HTML آفلاین، Office Scripts و Add-in)' : 'JavaScript in Class & Office (HTML, Office Scripts, Add-in)',
      category: isFa ? 'جاوااسکریپت و وب' : 'JS & Office Scripts',
      subtitle: isFa
        ? 'مقایسه مسیر آفلاین کلاس (evm-class.html) با Office Scripts و Office Add-in'
        : 'Offline HTML vs. Office Scripts (M365) vs. Office Add-in',
      content: (
        <div className="space-y-5 text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-[var(--cpai-radius)] bg-emerald-500/10 border border-emerald-500/30 space-y-2">
              <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
                <Globe className="w-4 h-4 shrink-0" />
                <span>۱. صفحه HTML آفلاین (evm-class.html)</span>
              </div>
              <ul className="space-y-1 text-[var(--cpai-text)] leading-relaxed">
                <li>• یک فایل با جاوااسکریپت خالص که در هر مرورگری باز می‌شود. <strong>اینترنت و اکسل لازم نیست.</strong></li>
                <li>• جدول قابل ویرایش، محاسبه همه شاخص‌ها، دکمه گزارش بحرانی، نمودار CPI/SPI، خروجی CSV و بازنشانی.</li>
                <li>• محدودیت: ماکرو داخل اکسل نیست و داده پس از بستن صفحه ذخیره نمی‌شود (از خروجی CSV بگیرید).</li>
              </ul>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-sky-500/10 border border-sky-500/30 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sky-800 dark:text-sky-300">
                <Code2 className="w-4 h-4 shrink-0" />
                <span>۲. Office Scripts (تب Automate)</span>
              </div>
              <ul className="space-y-1 text-[var(--cpai-text)] leading-relaxed">
                <li>• جاوااسکریپت (TypeScript) داخل <strong>Excel for the web</strong> و برخی نسخه‌های Microsoft 365.</li>
                <li>• با <CopyableCodeChip value="Power Automate" /> به سرویس‌های دیگر و ایمیل وصل می‌شود.</li>
                <li>• <strong>اینترنت لازم است</strong> و در Office 2016/2019/2021 معمولاً در دسترس نیست.</li>
              </ul>
            </div>

            <div className="p-4 rounded-[var(--cpai-radius)] bg-amber-500/10 border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>۳. Office Add-in (پوشه evm-addin)</span>
              </div>
              <ul className="space-y-1 text-[var(--cpai-text)] leading-relaxed">
                <li>• افزونه با JS و فایل <CopyableCodeChip value="manifest.xml" /> که پنل کناری داخل اکسل می‌سازد.</li>
                <li>• کتابخانه <CopyableCodeChip value="office.js" /> از سرور مایکروسافت لود می‌شود و <strong>HTTPS</strong> می‌خواهد (Node.js، <CopyableCodeChip value="office-addin-dev-certs" />، <CopyableCodeChip value="http-server" />، بارگذاری در <CopyableCodeChip value="Insert ← My Add-ins" />).</li>
                <li>• نتیجه‌گیری آموزشی: برای کلاس بیش از حد پیچیده است؛ VBA و HTML آفلاین ساده‌ترند.</li>
              </ul>
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`ساخت صفحه HTML تعاملی آفلاین (evm-class.html) برای ${ctx.disciplineShortFa}`}
            description={`با یک پرامپت دقیق از Claude یا Gemini بخواهید صفحه تعاملی محاسبه و نمودار «${ctx.disciplineShortFa}» را در یک فایل تک‌صفحه‌ای HTML/JS آماده ارائه به «${ctx.roleTone.roleSlideAudienceFa}» بسازد.`}
            prompt={ctx.aiPrompts.s1_2_js_html}
            badge="AI HTML/JS Builder"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'برای ارائه در کلاس یا اجرا روی سیستم‌های فاقد اکسل، فایل HTML+JS آفلاین سریع‌ترین راه است؛ و با کمک AI در کمتر از ۳۰ ثانیه نسخه اختصاصی دیسیپلین خودتان را می‌سازید.'
    },
    {
      id: 's1-2-python-office',
      title: isFa ? 'بخش سوم: پایتون (اکسل ← گزارش Word ← ارائه PowerPoint)' : 'Python Pipeline (Excel → Word → PowerPoint)',
      category: isFa ? 'اتوماسیون با Python' : 'Python Automation',
      subtitle: isFa
        ? 'نصب، منطق برنامه، دستورات ویندوز، رفع خطاها و تبدیل ماکرو به پایتون با AI'
        : 'openpyxl + python-docx + python-pptx on Windows + AI conversion',
      content: (
        <div className="space-y-5 text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--cpai-text)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs sm:text-sm">
            <div className="p-3.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1">
              <div className="font-bold text-[#1f5163] dark:text-[#6fb3c6]"><CopyableCodeChip value="evm_input.xlsx" /></div>
              <p className="text-[var(--cpai-muted)]">داده ورودی (ستون‌های A تا E، ردیف ۱ سرستون). درصد را هم ۸۰ و هم ۰٫۸ می‌فهمد.</p>
            </div>
            <div className="p-3.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1">
              <div className="font-bold text-emerald-700 dark:text-emerald-400"><CopyableCodeChip value="evm_report.py" /></div>
              <p className="text-[var(--cpai-muted)]">خواندن با <CopyableCodeChip value="openpyxl" />، محاسبه مستقل همه شاخص‌ها و تولید گزارش Word راست‌به‌چپ (<CopyableCodeChip value="python-docx" />).</p>
            </div>
            <div className="p-3.5 rounded-[var(--cpai-radius)] bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-1">
              <div className="font-bold text-purple-700 dark:text-purple-400"><CopyableCodeChip value="evm_slides.py" /></div>
              <p className="text-[var(--cpai-muted)]">تولید ۵ اسلاید PowerPoint (<CopyableCodeChip value="python-pptx" />): عنوان، شاخص‌ها، نمودار، جدول، بحرانی‌ها (کنار <CopyableCodeChip value="evm_report.py" /> باشد).</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <CopyableCodeBox
              code={PYTHON_WINDOWS_CMDS}
              title="نصب کتابخانه‌ها و اجرای اسکریپت در ویندوز (CMD / PowerShell)"
              badge="Windows CLI"
              dir="ltr"
              lang={lang}
              copyLabel="کپی دستورات"
            />
            <CopyableCodeBox
              code={PYTHON_METRICS_CORE}
              title="هسته منطق محاسبه در evm_report.py (آستانه با متغیر CRITICAL)"
              badge="Python Core"
              dir="ltr"
              lang={lang}
              copyLabel="کپی کد"
            />
          </div>

          <div className="p-4 rounded-xl border border-[var(--cpai-border)] bg-[var(--cpai-surface)] space-y-2 text-xs">
            <div className="font-bold text-sm text-[var(--cpai-text)]">خطاهای رایج ویندوز هنگام اجرا و راه‌حل سریع</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[
                ['is not recognized as an internal command', 'اسم فایل را تنها زده‌اید ← حتماً python evm_slides.py بزنید.'],
                ['can\'t open file ... No such file', 'اسکریپت در پوشه فعلی نیست ← با dir *.py چک و کنار هم کپی کنید.'],
                ['FileNotFoundError: \'evm_input.xlsx\'', 'فایل اکسل کنار اسکریپت نیست ← کنار فایل بگذارید یا مسیرش را آرگومان بدهید.'],
                ['No module named \'pptx\'', 'کتابخانه نصب نیست ← pip install python-pptx را بزنید.'],
                ['\'~~~~^^^^\' is not recognized', 'متن ارور قبلی را در CMD پیست کرده‌اید؛ بی‌خطر است، فقط دستور اصلی را بزنید.'],
                ['Permission denied هنگام ذخیره', 'فایل Word یا PowerPoint خروجی هنوز باز است ← ببندید و دوباره اجرا کنید.']
              ].map(([err, fix]) => (
                <div key={err} className="p-2.5 rounded-lg bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)]">
                  <span className="font-mono font-bold text-rose-700 dark:text-rose-300" dir="ltr">{err}: </span>
                  <span className="text-[var(--cpai-muted)]">{fix}</span>
                </div>
              ))}
            </div>
          </div>

          <AiPromptActionCard
            lang={lang}
            title={`ساخت یا سفارشی‌سازی گزارش پایتون Word و PowerPoint برای ${ctx.disciplineShortFa}`}
            description={`از AI بخواهید اسکریپت کامل تولید گزارش Word و اسلاید PowerPoint را دقیقاً با ساختار ستون‌ها، برندینگ و جمع‌بندی سطح «${ctx.roleShortFa}» بنویسد یا ماکرو VBA قبلی را به Python تبدیل کند.`}
            prompt={ctx.aiPrompts.s1_2_python_gen}
            badge="Python + AI"
            onLoadToSandbox={onLoadToSandbox}
          />
        </div>
      ),
      takeaway:
        'پایتون بهترین پل بین داده‌های خام اکسل و خروجی‌های رسمی Word و PowerPoint است؛ با یک پرامپت دقیق به AI می‌توانید کل اسکریپت را متناسب با گزارش مدیریتی سازمانتان بسازید.'
    },
    {
      id: 's1-2-exercises-glossary',
      title: isFa ? 'تمرین‌های ۱۱گانه، چک‌لیست ۱۰۰ امتیازی، واژه‌نامه و مربی AI' : '11 Exercises, Rubric, Glossary & AI Coach Prompts',
      category: isFa ? 'تمرین، ارزیابی و AI' : 'Practice & AI Coaching',
      subtitle: isFa
        ? '۱۱ تمرین گام‌به‌گام با پاسخ‌های کوتاه، چک‌لیست نمره‌دهی و ۵ پرامپت مربی AI'
        : '11 progressive exercises, 100-pt rubric, 16 glossary terms & 5 AI coach prompts',
      content: (
        <div className="space-y-5 text-[14.5px] sm:text-[15.5px] leading-[1.85] text-[var(--cpai-text)]">
          <ActiveContextBanner lang={lang} ctx={ctx} onOpenDisciplineModal={onOpenDisciplineModal} />

          {/* تمرین‌های ۱۱گانه */}
          <div className="space-y-2.5">
            <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-[#1f5163] dark:text-[#6fb3c6]" />
              <span>۱. تمرین‌های ۱۱گانه (ابتدا خودتان، سپس با AI، در پایان مقایسه با پاسخ)</span>
            </h4>
            <div className="overflow-x-auto rounded-xl border border-[var(--cpai-border)]">
              <table className="w-full text-[11.5px] sm:text-xs text-right border-collapse">
                <thead className="bg-[var(--cpai-surface-subtle)] border-b border-[var(--cpai-border)]">
                  <tr>
                    <th className="p-2">#</th>
                    <th className="p-2">سطح</th>
                    <th className="p-2">تمرین</th>
                    <th className="p-2">ابزار</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--cpai-border)]">
                  {[
                    ['۱', 'مقدماتی', 'PV و EV و CPI و SPI هر بسته و کل پروژه را دستی حساب کنید و با پاسخ‌نامه بسنجید', 'کاغذ'],
                    ['۲', 'مقدماتی', 'در اکسل جدول را بسازید و ستون «وضعیت» را با IF و رنگ‌بندی شرطی تکمیل کنید', 'اکسل'],
                    ['۳', 'مقدماتی', 'کد VBA را در فایل .xlsm بگذارید، SetupAll را اجرا و با پاسخ‌نامه مقایسه کنید', 'VBA'],
                    ['۴', 'متوسط', 'آستانه بحرانی را به ۰٫۹۶ تغییر دهید. چند بسته بحرانی می‌شود و چرا؟', 'VBA'],
                    ['۵', 'متوسط', 'در BuildDataSheet ردیف ششم («برق‌رسانی» یا ردیف دیسیپلین خود) اضافه کنید و حلقه‌ها را تنظیم کنید', 'VBA'],
                    ['۶', 'متوسط', 'با AI ماکرو بنویسید که ردیف‌های بحرانی شیت «داده» را قرمز کند', 'VBA + AI'],
                    ['۷', 'متوسط', 'یک خطای عمدی بسازید (نام شیت را در کد عوض کنید)، خطا را ببینید و با پرامپت خطایابی رفع کنید', 'VBA + AI'],
                    ['۸', 'متوسط', 'evm_report.py را با داده خودتان اجرا کنید و گزارش Word را بررسی کنید', 'Python'],
                    ['۹', 'پیشرفته', 'در evm_slides.py آستانه را عوض کنید و تفاوت اسلایدها را توضیح دهید', 'Python'],
                    ['۱۰', 'پیشرفته', 'با AI ماکرویی بنویسید که برای هر بسته بحرانی یک ایمیل پیش‌نویس در Outlook بسازد', 'VBA + AI'],
                    ['۱۱', 'پروژه', 'داده ۱۰ بسته کاری از پروژه خودتان بگیرید و کل چرخه (اکسل ← گزارش ← ارائه) را در ۵ دقیقه ارائه کنید', 'همه']
                  ].map(([n, lvl, desc, tool]) => (
                    <tr key={n}>
                      <td className="p-2 font-mono font-bold">{n}</td>
                      <td className="p-2">{lvl}</td>
                      <td className="p-2">{desc}</td>
                      <td className="p-2 font-mono">{tool}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs space-y-1">
              <div className="font-bold text-emerald-800 dark:text-emerald-300">پاسخ‌های کوتاه کلیدی:</div>
              <div>• <strong>تمرین ۲:</strong> <CopyableCodeChip value='=IF(MIN(H2,I2)<0.9,"بحرانی",IF(MIN(H2,I2)<1,"هشدار","سالم"))' /></div>
              <div>• <strong>تمرین ۴:</strong> با ۰٫۹۶، «حفاری» (۰٫۹۵۲) هم بحرانی می‌شود و تعداد بحرانی‌ها <strong>۴</strong> می‌گردد.</div>
              <div>• <strong>تمرین ۵ و ۶:</strong> تغییر <CopyableCodeChip value="To 6" /> به <CopyableCodeChip value="To 7" /> (یا استفاده از <CopyableCodeChip value="lastRow" />) و رنگ <CopyableCodeChip value="RGB(255,199,206)" />.</div>
              <div>• <strong>تمرین ۷ و ۹:</strong> خطای <CopyableCodeChip value="Subscript out of range" /> و تغییر شمارش کارت‌ها در اسلاید آخر به ۴ بسته (۳ کارت + خط «و ۱ بسته بحرانی دیگر»).</div>
            </div>
          </div>

          {/* پرامپت‌های مربی AI */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
              <Terminal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>۲. پرامپت‌های آماده مربی و تمرین با AI (کاستوم‌شده برای {ctx.disciplineShortFa})</span>
            </h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              {[
                { title: 'مربی تمرین (بدون لو دادن جواب)', badge: 'Coach', prompt: ctx.aiPrompts.s1_2_coach_tutor },
                { title: 'آزمون کوتاه ۵ سؤالی', badge: 'Quiz', prompt: ctx.aiPrompts.s1_2_coach_quiz },
                { title: 'تولید داده جدید دیسیپلین شما', badge: 'Data Gen', prompt: ctx.aiPrompts.s1_2_coach_data },
                { title: 'مرور کد و شکار باگ‌ها', badge: 'Code Review', prompt: ctx.aiPrompts.s1_2_coach_review }
              ].map((item) => (
                <CopyableCodeBox
                  key={item.title}
                  code={item.prompt}
                  title={item.title}
                  badge={item.badge}
                  variant="prompt"
                  dir="rtl"
                  lang={lang}
                  copyLabel="کپی"
                  extraActions={
                    <button
                      type="button"
                      onClick={() => onLoadToSandbox(item.prompt)}
                      className="inline-flex items-center gap-1 min-h-[30px] px-2 py-0.5 rounded-lg border border-indigo-500/40 bg-indigo-600 text-white text-[11px] font-semibold cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>سندباکس</span>
                    </button>
                  }
                />
              ))}
            </div>
          </div>

          {/* چک لیست ۱۰۰ امتیازی و واژه‌نامه */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-sm text-[var(--cpai-text)] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>چک‌لیست ارزیابی (۱۰۰ امتیاز)</span>
              </div>
              <ul className="space-y-1 text-[var(--cpai-muted)]">
                <li>• محاسبات EVM درست و مطابق پاسخ‌نامه: <strong>۳۰ امتیاز</strong></li>
                <li>• اجرای بی‌خطای ماکرو و گزارش درست: <strong>۲۵ امتیاز</strong></li>
                <li>• توضیح هر بخش کد با زبان خودتان: <strong>۱۵ امتیاز</strong></li>
                <li>• استفاده درست از AI (پرامپت دقیق، سنجش نتیجه، خطایابی): <strong>۱۵ امتیاز</strong></li>
                <li>• خروجی پایتون (Word و PowerPoint) با داده شخصی: <strong>۱۰ امتیاز</strong></li>
                <li>• تحلیل مدیریتی («چه باید کرد؟» در رده {ctx.roleShortFa}): <strong>۵ امتیاز</strong></li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[var(--cpai-surface-subtle)] border border-[var(--cpai-border)] space-y-2">
              <div className="font-bold text-sm text-[var(--cpai-text)] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#1f5163] dark:text-[#6fb3c6] shrink-0" />
                <span>واژه‌نامه سریع مایکروسافت آفیس و EVM</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] text-[var(--cpai-muted)]">
                <div><strong>BAC:</strong> بودجه در تکمیل</div>
                <div><strong>PV / EV / AC:</strong> برنامه‌ای / کسب‌شده / واقعی</div>
                <div><strong>CPI / SPI:</strong> شاخص هزینه / زمان‌بندی</div>
                <div><strong>EAC / ETC / VAC:</strong> برآورد نهایی / باقیمانده / انحراف</div>
                <div><strong>TCPI:</strong> بازدهی لازم ادامه کار</div>
                <div><strong>VBA / .xlsm:</strong> زبان ماکرو / فایل ماکرودار</div>
                <div><strong>Module:</strong> ظرف کد در ادیتور VBA</div>
                <div><strong>Office Script / Add-in:</strong> TS آنلاین / پنل manifest.xml</div>
              </div>
            </div>
          </div>
        </div>
      ),
      takeaway:
        'همان‌طور که در آفیس دسکتاپ یاد گرفتیم ابتدا داده را تمیز و منطق را راستی‌آزمایی کنیم و بعد با AI کد تولید کنیم، در گام‌های ۱-۳ تا ۱-۶ همین انضباط را به اکوسیستم ابری گوگل ورک‌اسپیس می‌بریم.'
    }
  ];

  return (
    <FocusedModuleDeck
      lang={lang}
      testId="session1-microsoft-office-module"
      moduleCode={isFa ? 'ماژول ۱-۲' : 'Module 1-2'}
      moduleTitle={
        isFa
          ? 'مایکروسافت آفیس و اکسل هوشمند؛ خودکارسازی EVM با VBA، جاوااسکریپت، پایتون و AI'
          : 'Microsoft Office & Excel Automation: EVM with VBA, JS, Python & AI'
      }
      moduleSubtitle={
        isFa
          ? `۶۰ دقیقه · پیش از گوگل ورک‌اسپیس · ${ctx.disciplineShortFa} (${ctx.roleShortFa})`
          : `60 min · Desktop Excel, VBA, JS & Python before Google Workspace`
      }
      steps={steps}
    />
  );
};
