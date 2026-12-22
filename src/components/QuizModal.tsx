import React, { useState } from 'react';
import { CheckCircle2, X, XCircle } from 'lucide-react';
import type { ClinicalCase } from '../types';
import { MedicalSchematic } from './MedicalSchematic';

interface Props {
  caseItem: ClinicalCase;
  onClose: () => void;
  onAnswer: (correct: boolean) => void;
  onOpenFullCase: (id: string) => void;
}

export const QuizModal: React.FC<Props> = ({ caseItem, onClose, onAnswer, onOpenFullCase }) => {
  const [picked, setPicked] = useState<number | null>(null);
  const q = caseItem.quizQuestion;
  const isCorrect = picked === q.answerIndex;

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswer(idx === q.answerIndex);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ fontSize: 11, color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              CLINICAL QUIZ · {caseItem.modality}
            </div>
            <h3 style={{ margin: 0, fontSize: 15.5 }}>读片挑战 · 病例自测</h3>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ width: '100%', maxHeight: 240, borderRadius: 12, overflow: 'hidden', background: '#030508', display: 'flex', justifyContent: 'center' }}>
            {caseItem.media.type === 'image' && caseItem.media.src ? (
              <img src={caseItem.media.src} alt="自测影像" style={{ maxHeight: 240, objectFit: 'contain', width: '100%' }} />
            ) : (
              caseItem.media.schematicId && (
                <div style={{ height: 220, width: 220 }}>
                  <MedicalSchematic id={caseItem.media.schematicId} />
                </div>
              )
            )}
          </div>

          <div style={{ fontSize: 12.2, color: 'var(--text-muted)' }}>
            病史提示：{caseItem.patientInfo}。{caseItem.history}
          </div>

          <div style={{ fontSize: 14, fontWeight: 650, lineHeight: 1.5 }}>{q.stem}</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {q.options.map((opt, idx) => {
              let cls = 'quiz-option';
              if (picked !== null) {
                if (idx === q.answerIndex) cls += ' correct';
                else if (idx === picked) cls += ' wrong';
              }
              return (
                <button key={idx} className={cls} disabled={picked !== null} onClick={() => handlePick(idx)}>
                  <span className="quiz-key">{String.fromCharCode(65 + idx)}</span>
                  <span style={{ flex: 1 }}>{opt}</span>
                  {picked !== null && idx === q.answerIndex && <CheckCircle2 size={17} color="var(--accent-emerald)" />}
                  {picked === idx && idx !== q.answerIndex && <XCircle size={17} color="var(--accent-crimson)" />}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className={isCorrect ? 'pearl-box' : 'warn-box'}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>
                {isCorrect ? '回答正确！+1 经验' : `回答有误，正确答案：${String.fromCharCode(65 + q.answerIndex)}`}
              </div>
              <div style={{ fontSize: 12.6, marginBottom: 10 }}>{q.explanation}</div>
              <button
                className="btn-secondary"
                style={{ height: 32, fontSize: 12 }}
                onClick={() => {
                  onClose();
                  onOpenFullCase(caseItem.id);
                }}
              >
                深入查看完整病例解析
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
