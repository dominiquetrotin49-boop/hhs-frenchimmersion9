import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { MUSEE_PROJECT, TOOLBOX_TIERS } from '../../data/unit3Data';

export default function Unit3MuseeSection({ onNavigateTab }) {
  const [checkedSteps, setCheckedSteps] = useState({});
  const [openRubricId, setOpenRubricId] = useState(MUSEE_PROJECT.rubric[0].id);
  const [openTierId, setOpenTierId] = useState('tier1');
  const [copiedChip, setCopiedChip] = useState(null);

  const toggleStep = (id) => {
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyChip = (text) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedChip(text);
    setTimeout(() => setCopiedChip(null), 1500);
  };

  const completedCount = Object.values(checkedSteps).filter(Boolean).length;

  return (
    <div className="space-y-6 fade-in">
      {/* Hero Banner */}
      <div
        className="rounded-2xl p-6 shadow-md"
        style={{
          background: 'linear-gradient(135deg, #312e81 0%, #4338ca 55%, #5b21b6 100%)',
          color: '#ffffff'
        }}
      >
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2"
              style={{ background: 'rgba(255, 255, 255, 0.18)', color: '#ffffff' }}
            >
              🏛️ Produit Final • Unité 3
            </span>
            <h2 className="text-2xl font-black tracking-tight" style={{ color: '#ffffff' }}>
              {MUSEE_PROJECT.title}
            </h2>
            <p className="text-sm mt-1 font-medium" style={{ color: '#e0e7ff' }}>
              {MUSEE_PROJECT.subtitle}
            </p>
          </div>
          <div
            className="px-4 py-2 rounded-xl text-xs font-extrabold"
            style={{
              background: 'rgba(255, 255, 255, 0.18)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              color: '#ffffff'
            }}
          >
            Progression : {completedCount} / {MUSEE_PROJECT.steps.length} étapes
          </div>
        </div>
        <p className="text-sm leading-relaxed mt-4 max-w-3xl" style={{ color: '#f8fafc' }}>
          {MUSEE_PROJECT.intro}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          {MUSEE_PROJECT.focusPoints.map((fp) => (
            <div
              key={fp.title}
              className="p-3.5 rounded-xl"
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                color: '#ffffff'
              }}
            >
              <div className="text-sm font-extrabold flex items-center gap-1.5 mb-1" style={{ color: '#ffffff' }}>
                <span>{fp.icon}</span>
                <span>{fp.title}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#e0e7ff' }}>
                {fp.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Step-by-step Roadmap */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <Layers size={20} className="text-indigo-600" />
          Feuille de route : les 4 étapes du projet
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MUSEE_PROJECT.steps.map((step) => {
            const done = !!checkedSteps[step.id];
            return (
              <div
                key={step.id}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 ${
                  done ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{step.icon}</span>
                      <h4 className="font-extrabold text-slate-900 text-sm">
                        Étape {step.num} : {step.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border cursor-pointer shrink-0 ${
                        done
                          ? 'bg-emerald-600 text-white border-emerald-700'
                          : 'bg-white text-slate-600 border-slate-300 hover:border-indigo-400'
                      }`}
                    >
                      {done ? '✓ Fait' : 'À faire'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{step.text}</p>
                  <ul className="space-y-1 pt-1">
                    {step.tips.map((tip) => (
                      <li key={tip} className="text-[11px] text-slate-600 font-medium">
                        • {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                {step.goto && onNavigateTab && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab(step.goto.tab)}
                    className="self-start px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{step.goto.label}</span>
                    <ArrowRight size={13} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Annotated Model */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles size={18} className="text-indigo-600" />
            {MUSEE_PROJECT.model.title}
          </h3>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-extrabold uppercase">
            <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">Imparfait</span>
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Passé composé</span>
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800">Verbe pronominal</span>
            <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800">Adjectifs accordés</span>
          </div>
        </div>
        <p className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm leading-loose text-slate-800">
          {MUSEE_PROJECT.model.parts.map((part, i) => {
            if (part.type === 'text') return <span key={i}>{part.text}</span>;
            const cls =
              part.type === 'imparfait'
                ? 'bg-indigo-100 text-indigo-900 px-1 rounded font-bold'
                : part.type === 'pc'
                ? 'bg-emerald-100 text-emerald-900 px-1 rounded font-bold'
                : part.type === 'pron'
                ? 'bg-amber-100 text-amber-900 px-1 rounded font-bold'
                : 'bg-rose-100 text-rose-900 px-1 rounded font-bold';
            return (
              <span key={i} className={cls}>
                {part.text}
              </span>
            );
          })}
        </p>
      </div>

      {/* Evaluation Rubric & Tiered Toolbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interactive Rubric */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Award size={18} className="text-indigo-600" />
            Grille d'évaluation interactive
          </h3>
          <div className="space-y-2.5">
            {MUSEE_PROJECT.rubric.map((crit) => {
              const isOpen = openRubricId === crit.id;
              return (
                <div key={crit.id} className="rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenRubricId(isOpen ? null : crit.id)}
                    className="w-full px-4 py-3 bg-slate-50 hover:bg-indigo-50/50 flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div>
                      <span className="font-extrabold text-sm text-slate-900">{crit.title}</span>
                      <span className="ml-2 text-xs font-black px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                        {crit.weight} %
                      </span>
                    </div>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white space-y-2 border-t border-slate-200">
                      <p className="text-xs text-slate-600 font-medium">{crit.desc}</p>
                      <div className="grid grid-cols-1 gap-1.5 pt-1">
                        {[4, 3, 2, 1].map((lvl) => (
                          <div key={lvl} className="text-xs p-2 rounded-lg bg-slate-50 border border-slate-200">
                            <strong className="text-indigo-700">Niveau {lvl} :</strong> {crit.levels[lvl]}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Boîte à Outils (UDL Tiered Writing Scaffold) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-emerald-600" />
            🧰 Boîte à Outils — Aide à la rédaction
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Clique sur une expression pour la copier dans ton presse-papiers.
          </p>

          <div className="flex flex-wrap gap-2">
            {TOOLBOX_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setOpenTierId(tier.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                  openTierId === tier.id
                    ? 'bg-indigo-600 text-white border-indigo-700'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {tier.badge} : {tier.title}
              </button>
            ))}
          </div>

          {TOOLBOX_TIERS.filter((t) => t.id === openTierId).map((tier) => (
            <div key={tier.id} className="space-y-3 pt-2">
              {tier.groups.map((grp) => (
                <div key={grp.label} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700 block">
                    {grp.label}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((item) => {
                      const isCopied = copiedChip === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handleCopyChip(item)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-xs font-medium text-slate-700 cursor-pointer transition-all"
                        >
                          <span>{item}</span>
                          {isCopied ? (
                            <Check size={12} className="text-emerald-600" />
                          ) : (
                            <Copy size={11} className="text-slate-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
