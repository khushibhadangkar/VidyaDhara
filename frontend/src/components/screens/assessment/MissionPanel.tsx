'use client';

import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, Target } from 'lucide-react';
import { Mission } from '@/lib/api';
import Badge from '@/components/common/Badge';

interface MissionPanelProps {
  mission: Mission;
  result: Record<string, unknown> | null;
  isLoading: boolean;
  onSubmit: (
    decisions: Array<{ node_id: string; choice_id: string }>,
    freeText: string,
  ) => void;
  onBack: () => void;
}

export default function MissionPanel({
  mission,
  result,
  isLoading,
  onSubmit,
  onBack,
}: MissionPanelProps) {
  const [step, setStep] = useState(0);
  const [decisions, setDecisions] = useState<Array<{ node_id: string; choice_id: string }>>([]);
  const [freeText, setFreeText] = useState('');

  const decisionNodes = mission.nodes.filter((n) => n.choices.length > 0);
  const currentNode = decisionNodes[step];

  const [showFreeText, setShowFreeText] = useState(false);

  const handleChoice = (choiceId: string) => {
    if (!currentNode) return;
    const next = [...decisions, { node_id: currentNode.id, choice_id: choiceId }];
    setDecisions(next);
    if (step + 1 >= decisionNodes.length) {
      setShowFreeText(true);
    } else {
      setStep(step + 1);
    }
  };

  if (result) {
    const score = result.overall_score as number;
    const confidence = result.confidence as number;
    const needsReview = result.needs_review as boolean;
    return (
      <div className="p-8 max-w-3xl mx-auto space-y-6">
        <button onClick={onBack} className="text-xs text-[#64748B] hover:text-[#264092] flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Results
        </button>
        <div className="bg-white rounded-3xl border border-[#E6DFD3] p-6 space-y-4">
          <Badge variant={score >= 65 ? 'green' : 'saffron'}>Mission Complete</Badge>
          <h2 className="text-2xl font-editorial font-bold">{mission.title}</h2>
          <p className="text-sm text-[#64748B]">Overall score: <strong>{score}%</strong></p>
          <p className="text-xs text-[#64748B]">AI confidence: {(confidence * 100).toFixed(0)}% {needsReview && '(flagged for review)'}</p>
          {Array.isArray(result.decision_feedback) && (
            <ul className="text-xs space-y-1 text-[#475569]">
              {(result.decision_feedback as string[]).map((f, i) => (
                <li key={i}>• {f}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6 animate-in fade-in">
      <button onClick={onBack} className="text-xs text-[#64748B] hover:text-[#264092] flex items-center gap-1">
        <ArrowLeft className="w-3.5 h-3.5" /> Back
      </button>
      <div className="flex items-center gap-2">
        <Target className="w-4 h-4 text-[#264092]" />
        <Badge variant="navy">Real-World Mission</Badge>
      </div>
      <h2 className="text-2xl font-editorial font-bold text-[#1A2233]">{mission.title}</h2>
      <p className="text-sm text-[#64748B]">{mission.description}</p>

      {currentNode && (
        <div className="bg-white rounded-3xl border border-[#E6DFD3] p-6 space-y-4">
          <p className="text-sm leading-relaxed">{currentNode.scenario}</p>
          <p className="text-xs font-semibold text-[#264092]">{currentNode.decision_prompt}</p>
          <div className="space-y-2">
            {currentNode.choices.map((c) => (
              <button
                key={c.id}
                onClick={() => handleChoice(c.id)}
                disabled={isLoading}
                className="w-full text-left px-4 py-3 rounded-xl border border-[#E6DFD3] hover:border-[#264092]/40 hover:bg-[#EEF2FB] text-xs transition-colors"
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {showFreeText && !result && (
        <div className="bg-white rounded-3xl border border-[#E6DFD3] p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#264092]">
            <ShieldCheck className="w-4 h-4" /> Final Justification
          </div>
          <textarea
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
            placeholder="Explain your sampling adjustment approach and quality safeguards..."
            className="w-full h-28 text-xs border border-[#E6DFD3] rounded-xl p-3 resize-none"
          />
          <button
            onClick={() => onSubmit(decisions, freeText)}
            disabled={isLoading || !freeText.trim()}
            className="px-5 py-2 rounded-xl bg-[#264092] text-white text-xs font-semibold disabled:opacity-50"
          >
            {isLoading ? 'Evaluating...' : 'Submit Mission'}
          </button>
        </div>
      )}
    </div>
  );
}
