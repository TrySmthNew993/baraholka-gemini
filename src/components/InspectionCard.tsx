import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, SearchCheck } from 'lucide-react';
import type {
  InspectionFinding,
  InspectionType,
  Language,
} from '../types/game';
import { UI, t } from '../i18n/translations';

interface InspectionCardProps {
  type: InspectionType;
  lang: Language;
  done: boolean;
  finding?: InspectionFinding;
  disabled?: boolean;
  onRunInspection: () => void;
}

export function InspectionCard({
  type,
  lang,
  done,
  finding,
  disabled,
  onRunInspection,
}: InspectionCardProps) {
  const [scanning, setScanning] = useState(false);

  const handleClick = () => {
    if (done || scanning || disabled) return;
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
      onRunInspection();
    }, 950);
  };

  if (scanning) {
    return (
      <div className="mb-2 rounded-xl border border-teal-300 bg-teal-50/90 px-3 py-2.5 flex items-center gap-2.5 animate-pop-in">
        <Loader2 className="w-4 h-4 text-teal-700 animate-spin shrink-0" />
        <span className="text-[12px] font-semibold text-teal-900">
          {t(UI.inspection.scanning[type], lang)}
        </span>
      </div>
    );
  }

  if (done && finding) {
    const isScam = finding.severity === 'scam';
    const isMajor = finding.severity === 'major';
    const isClean = finding.severity === 'clean';

    const boxStyle = isScam
      ? 'bg-rose-50 border-rose-300 text-rose-900'
      : isMajor
      ? 'bg-amber-50 border-amber-300 text-amber-950'
      : isClean
      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
      : 'bg-sky-50 border-sky-200 text-sky-950';

    const badgeText = isScam
      ? UI.inspection.scamBadge
      : isMajor
      ? UI.inspection.majorBadge
      : isClean
      ? UI.inspection.cleanBadge
      : UI.inspection.minorBadge;

    return (
      <div className={`mb-2 rounded-xl border px-3 py-2 text-left ${boxStyle}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider">
            {isClean ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            )}
            {t(UI.inspection.title, lang)}
          </span>
          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-white/80">
            {t(badgeText, lang)}
          </span>
        </div>
        <p className="text-[12px] font-bold mt-1 leading-snug">
          {t(finding.title, lang)}
        </p>
        {!isClean && (
          <p className="text-[11px] opacity-80 mt-0.5">
            {t(UI.inspection.leverageHint, lang)}
          </p>
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className="mb-2 w-full rounded-xl border border-dashed border-teal-500/60 bg-teal-50/70 hover:bg-teal-100/70 active:scale-[0.99] transition px-3 py-2 flex items-center justify-center gap-2 text-[12.5px] font-bold text-[#002f34] cursor-pointer disabled:opacity-45"
    >
      <SearchCheck className="w-4 h-4 text-teal-700" />
      <span>{t(UI.inspection.btnLabel[type], lang)}</span>
    </button>
  );
}
