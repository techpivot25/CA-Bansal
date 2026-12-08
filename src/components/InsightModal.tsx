import { useEffect } from 'react';
import { X, CheckSquare } from 'lucide-react';
import { InsightArticle } from '../data/firmData';

interface InsightModalProps {
  article: InsightArticle | null;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

export function InsightModal({ article, onClose, onInquire }: InsightModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F2B4C]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#D8E2EE] rounded-md w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-[#0F2B4C] text-white border-b border-[#1E4E7F] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-1.5">
              <span className="font-semibold text-[#E6B865]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.date}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Ref: {article.referenceCode}</span>
            </div>
            <h3 id="insight-modal-title" className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
              {article.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close regulatory briefing"
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6 max-w-2xl">
          <div className="space-y-4">
            {article.bodyParagraphs.map((paragraph, index) => (
              <p key={index} className="text-base text-slate-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-5 border-t border-slate-200">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1B4D7E] mb-3">
              Key Regulatory Considerations
            </h4>
            <ul className="space-y-2">
              {article.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <span className="text-[#C8963E] font-bold shrink-0" aria-hidden="true">—</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#EEF4FA] border border-[#D8E2EE] rounded-md p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0F2B4C] mb-3">
              Compliance Verification Checklist
            </h4>
            <ul className="space-y-2.5">
              {article.actionChecklist.map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <CheckSquare className="w-4 h-4 text-[#C8963E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-4">
            Disclaimer: This summary is prepared strictly for general informational reference and does not constitute a formal legal or tax opinion.
          </p>
        </div>

        <div className="bg-[#F4F7FB] border-t border-[#D8E2EE] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-slate-600 hover:text-[#0F2B4C] transition-colors min-h-[40px] px-2"
          >
            Close Briefing
          </button>
          <button
            type="button"
            onClick={() => onInquire(article.category)}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2B4C] hover:bg-[#1B4D7E] rounded transition-colors min-h-[44px]"
          >
            Discuss Specific Applicability
          </button>
        </div>
      </div>
    </div>
  );
}
