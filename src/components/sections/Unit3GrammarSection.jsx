import React, { useState, useEffect } from 'react';
import { Volume2, AlertTriangle, HelpCircle } from 'lucide-react';
import { speakFrench } from '../../utils/speechUtils';
import confetti from 'canvas-confetti';
import {
  ADJECTIFS_DATA,
  ADJ_GENRE_FORMS,
  ADJ_PLACEMENT,
  ADJ_QUIZ,
  PRONOUN_LABELS,
  PRONOMINAUX_DATA,
  PRONOMINAUX_RULES,
  PRONOMINAUX_TRAP,
  PRON_QUIZ,
  RECIT_SPLIT,
  RECIT_SIGNAL_WORDS,
  RECIT_CONJ_MODELS,
  RECIT_TIMELINE,
  RECIT_QUIZ
} from '../../data/unit3Data';
import './Unit2Grammar.css';

const MODULES = [
  { id: 'adjectifs', label: '1. Adjectifs : accords & placement', icon: '🎨' },
  { id: 'pronominaux', label: '2. Verbes pronominaux', icon: '🪞' },
  { id: 'recit', label: '3. Passé composé vs Imparfait', icon: '⏳' }
];

export default function Unit3GrammarSection({ initialModule = 'adjectifs' }) {
  const [activeModule, setActiveModule] = useState(initialModule);
  const [selectedAdjId, setSelectedAdjId] = useState(ADJECTIFS_DATA[0].id);
  const [selectedPronId, setSelectedPronId] = useState(PRONOMINAUX_DATA[0].id);
  const [pronTense, setPronTense] = useState('both'); // 'present' | 'pc' | 'both'
  const [selectedRecitVerbIdx, setSelectedRecitVerbIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});

  useEffect(() => {
    setActiveModule(initialModule);
  }, [initialModule]);

  const currentAdj = ADJECTIFS_DATA.find((a) => a.id === selectedAdjId) || ADJECTIFS_DATA[0];
  const currentPron = PRONOMINAUX_DATA.find((p) => p.id === selectedPronId) || PRONOMINAUX_DATA[0];
  const currentRecitVerb = RECIT_CONJ_MODELS[selectedRecitVerbIdx] || RECIT_CONJ_MODELS[0];

  const handleQuizAnswer = (qId, option, correctOption) => {
    if (quizAnswers[qId]) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: option }));
    if (option === correctOption) {
      confetti({ particleCount: 35, spread: 50, origin: { y: 0.8 } });
    }
  };

  const renderQuizBlock = (questions) => (
    <section className="u2g-block">
      <h3 className="u2g-block-title">
        <span className="u2g-step">4</span> Teste-toi
      </h3>
      {questions.map((q, idx) => {
        const sel = quizAnswers[q.id];
        const right = sel === q.correct;
        return (
          <div className="u2g-q" key={q.id}>
            <p>
              Question {idx + 1} : {q.question}
            </p>
            <div className="u2g-opts">
              {q.options.map((opt, i) => {
                let cls = 'u2g-opt';
                if (sel) {
                  if (opt === q.correct) cls += ' right';
                  else if (opt === sel) cls += ' wrong';
                }
                return (
                  <button
                    key={i}
                    type="button"
                    className={cls}
                    disabled={!!sel}
                    onClick={() => handleQuizAnswer(q.id, opt, q.correct)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {sel && (
              <div className={`u2g-fb ${right ? 'right' : 'wrong'}`}>
                {right
                  ? `✔ ${q.explanation}`
                  : `✘ Pas tout à fait. La bonne réponse est : « ${q.correct} ». ${q.explanation}`}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );

  return (
    <div className="u2g theme-indigo fade-in">
      {/* Hero Banner */}
      <div className="u2g-hero">
        <span className="eyebrow">Unité 3 • Dossier 2 • Le Studio de la Diversité</span>
        <h2>Outils linguistiques : Identité, Famille et Souvenirs</h2>
        <p>
          Maîtrise les accords et le placement des adjectifs, les verbes pronominaux d'expression de soi et
          l'alternance passé composé / imparfait pour raconter ton héritage.
        </p>
      </div>

      {/* Module Switcher */}
      <div className="flex flex-wrap gap-2 mb-6">
        {MODULES.map((mod) => {
          const isActive = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModule(mod.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 transition-all cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/60'
              }`}
            >
              <span>{mod.icon}</span>
              <span>{mod.label}</span>
            </button>
          );
        })}
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* MODULE 1 : LES ADJECTIFS DESCRIPTIFS (ACCORDS ET PLACEMENT)       */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeModule === 'adjectifs' && (
        <div className="fade-in">
          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">1</span> Les règles d'accord en genre et en nombre
            </h3>
            <div className="u2g-rules">
              <div className="u2g-rule">
                <h4>Adjectifs en -e (altruiste, autoritaire)</h4>
                <p>
                  Ils ne changent pas au féminin. Au pluriel, on ajoute simplement <strong>-s</strong>.
                </p>
                <div className="u2g-ex">
                  <span className="ok">✔</span> un ami altruiste / une amie altruiste
                </div>
              </div>
              <div className="u2g-rule">
                <h4>Adjectifs réguliers (+e, +s)</h4>
                <p>
                  <em>Persévérant → persévérante</em>, <em>bienveillant → bienveillante</em>, <em>serein → sereine</em>.
                </p>
                <div className="u2g-ex">
                  <span className="ok">✔</span> des sœurs persévérantes
                </div>
              </div>
              <div className="u2g-rule">
                <h4>Terminaisons spéciales (-eux, -el)</h4>
                <p>
                  <strong>-eux → -euse</strong> (<em>pointilleux → pointilleuse</em>). <strong>-el → -elle</strong> (
                  <em>fusionnel → fusionnelle</em>).
                </p>
                <div className="u2g-ex">
                  <span className="ok">✔</span> une relation fusionnelle
                </div>
              </div>
            </div>
          </section>

          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">2</span> Explore les adjectifs de l'Unité 3
            </h3>
            <p className="u2g-lead">Clique sur un adjectif pour voir ses quatre formes et des exemples en contexte.</p>

            <div className="u2g-chips">
              {ADJECTIFS_DATA.map((adj) => (
                <button
                  key={adj.id}
                  type="button"
                  className={`u2g-chip ${adj.id === currentAdj.id ? 'active' : ''}`}
                  onClick={() => setSelectedAdjId(adj.id)}
                >
                  <span className="v">{adj.base}</span>
                  <span className="t">{adj.tag}</span>
                </button>
              ))}
            </div>

            <div className="u2g-detail">
              <div className="u2g-detail-head">
                <div>
                  <h3>
                    {currentAdj.base}
                    <span className="u2g-badge">{currentAdj.tag}</span>
                  </h3>
                </div>
                <button type="button" className="u2g-listen" onClick={() => speakFrench(currentAdj.ex.fs)}>
                  <Volume2 size={16} /> Écouter un exemple
                </button>
              </div>

              <div className="u2g-tip">💡 <strong>Astuce :</strong> {currentAdj.tip}</div>

              <div className="u2g-forms">
                {ADJ_GENRE_FORMS.map((f) => (
                  <div className="u2g-form" key={f.key}>
                    <div className="who">{f.label}</div>
                    <div className="row">
                      <span>Forme</span>
                      <span className="aff">{currentAdj[f.key]}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 font-medium">{currentAdj.ex[f.key]}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">3</span> Le placement : avant ou après le nom ?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="u2g-rule">
                <h4>1. Avant le nom : la règle BAGS</h4>
                <ul className="space-y-1.5 mt-2 text-sm">
                  {ADJ_PLACEMENT.bags.map((b) => (
                    <li key={b.cat}>
                      <strong>{b.cat}</strong> ({b.words}) → <em>{b.ex}</em>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="u2g-rule">
                <h4>2. Après le nom : la règle générale</h4>
                <ul className="space-y-1.5 mt-2 text-sm">
                  {ADJ_PLACEMENT.after.map((a) => (
                    <li key={a.cat}>
                      <strong>{a.cat}</strong> → <em>{a.ex}</em>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="u2g-table-wrap">
              <table className="u2g-table">
                <thead>
                  <tr>
                    <th>Adjectif</th>
                    <th>Avant le nom (sens figuré / subjectif)</th>
                    <th>Après le nom (sens littéral)</th>
                  </tr>
                </thead>
                <tbody>
                  {ADJ_PLACEMENT.meaning.map((m) => (
                    <tr key={m.adj}>
                      <td className="verb">{m.adj}</td>
                      <td className="aff">{m.before}</td>
                      <td>{m.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {renderQuizBlock(ADJ_QUIZ)}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* MODULE 2 : LES VERBES PRONOMINAUX                                 */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeModule === 'pronominaux' && (
        <div className="fade-in">
          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">1</span> Fonctionnement des verbes pronominaux
            </h3>
            <div className="u2g-rules mb-4">
              {PRONOMINAUX_RULES.map((r) => (
                <div className="u2g-rule" key={r.title}>
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                  <div className="u2g-ex">
                    <span className="ok">✔</span> {r.ex}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-amber-300 bg-amber-50 text-amber-950 space-y-1.5">
              <div className="flex items-center gap-2 font-black text-sm">
                <AlertTriangle size={17} className="text-amber-600 shrink-0" />
                <span>{PRONOMINAUX_TRAP.title}</span>
              </div>
              <p className="text-sm">{PRONOMINAUX_TRAP.text}</p>
              <p className="text-sm font-bold text-amber-900">
                Ex. : {PRONOMINAUX_TRAP.ex} — <span className="text-emerald-800">{PRONOMINAUX_TRAP.contrast}</span>
              </p>
            </div>
          </section>

          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">2</span> Explore les 8 verbes pronominaux de l'Unité 3
            </h3>
            <div className="u2g-chips">
              {PRONOMINAUX_DATA.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`u2g-chip ${p.id === currentPron.id ? 'active' : ''}`}
                  onClick={() => setSelectedPronId(p.id)}
                >
                  <span className="v">{p.verb}</span>
                  <span className="t">{p.tag}</span>
                </button>
              ))}
            </div>

            <div className="u2g-detail">
              <div className="u2g-detail-head">
                <div>
                  <h3>
                    {currentPron.verb}
                    <span className="u2g-badge">{currentPron.english}</span>
                  </h3>
                </div>
                <button type="button" className="u2g-listen" onClick={() => speakFrench(currentPron.example)}>
                  <Volume2 size={16} /> Écouter
                </button>
              </div>

              <div className="u2g-tip">💡 <strong>Astuce :</strong> {currentPron.ruleTip}</div>

              <div className="u2g-toggle" role="group" aria-label="Choisir le temps">
                <button type="button" className={pronTense === 'both' ? 'active' : ''} onClick={() => setPronTense('both')}>
                  Présent &amp; Passé composé
                </button>
                <button type="button" className={pronTense === 'present' ? 'active' : ''} onClick={() => setPronTense('present')}>
                  Présent
                </button>
                <button type="button" className={pronTense === 'pc' ? 'active' : ''} onClick={() => setPronTense('pc')}>
                  Passé composé
                </button>
              </div>

              <div className="u2g-conj">
                {PRONOUN_LABELS.map((pr, idx) => (
                  <div key={pr}>
                    <div className="pr">{pr}</div>
                    {(pronTense === 'both' || pronTense === 'present') && (
                      <div className="fm" style={{ fontSize: '0.98rem' }}>
                        {currentPron.present[idx]}
                      </div>
                    )}
                    {(pronTense === 'both' || pronTense === 'pc') && (
                      <div className="en" style={{ fontSize: '0.82rem', color: '#047857', marginTop: '0.2rem' }}>
                        {currentPron.pc[idx]}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="u2g-examples">
                <div className="u2g-example pos">
                  <span className="lbl">✔ Au présent</span>
                  « {currentPron.example} »
                </div>
                <div className="u2g-example info">
                  <span className="lbl">⏳ Au passé (récit)</span>
                  « {currentPron.exampleTrans} »
                </div>
              </div>
            </div>
          </section>

          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">3</span> Tableau récapitulatif
            </h3>
            <div className="u2g-table-wrap">
              <table className="u2g-table">
                <thead>
                  <tr>
                    <th>Verbe</th>
                    <th>Présent (je)</th>
                    <th>Passé composé (elle)</th>
                    <th>Sens</th>
                  </tr>
                </thead>
                <tbody>
                  {PRONOMINAUX_DATA.map((p) => (
                    <tr key={p.id}>
                      <td className="verb">{p.verb}</td>
                      <td>{p.present[0]}</td>
                      <td className="aff">{p.pc[2]}</td>
                      <td>{p.english}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {renderQuizBlock(PRON_QUIZ)}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* MODULE 3 : PASSÉ COMPOSÉ VS IMPARFAIT (SOUVENIRS & HÉRITAGE)     */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeModule === 'recit' && (
        <div className="fade-in">
          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">1</span> Deux temps complémentaires pour raconter son histoire
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="u2g-rule">
                <h4>🎥 {RECIT_SPLIT.imparfait.title}</h4>
                <p className="font-bold text-indigo-700 text-xs mt-1 mb-2">{RECIT_SPLIT.imparfait.question}</p>
                <ul className="space-y-1.5 text-sm">
                  {RECIT_SPLIT.imparfait.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
                <div className="u2g-ex">{RECIT_SPLIT.imparfait.exemples[0]}</div>
              </div>
              <div className="u2g-rule" style={{ borderLeftColor: '#059669' }}>
                <h4>⚡ {RECIT_SPLIT.passeCompose.title}</h4>
                <p className="font-bold text-emerald-700 text-xs mt-1 mb-2">{RECIT_SPLIT.passeCompose.question}</p>
                <ul className="space-y-1.5 text-sm">
                  {RECIT_SPLIT.passeCompose.points.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
                <div className="u2g-ex" style={{ borderColor: '#059669' }}>
                  {RECIT_SPLIT.passeCompose.exemples[0]}
                </div>
              </div>
            </div>
          </section>

          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">2</span> Les mots-signaux &amp; la ligne du temps
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                <span className="text-xs font-black uppercase tracking-wider text-indigo-700 block mb-2">
                  Signaux de l'imparfait (habitude / décor)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {RECIT_SIGNAL_WORDS.imparfait.map((w) => (
                    <span
                      key={w}
                      className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-900"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-700 block mb-2">
                  Signaux du passé composé (action précise)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {RECIT_SIGNAL_WORDS.passeCompose.map((w) => (
                    <span
                      key={w}
                      className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-900"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RECIT_TIMELINE.map((item) => (
                <div
                  key={item.step}
                  className={`p-3.5 rounded-xl border ${
                    item.tense === 'Imparfait'
                      ? 'bg-indigo-50/60 border-indigo-200'
                      : 'bg-emerald-50/60 border-emerald-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-black text-slate-800">
                      {item.step}. {item.label}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        item.tense === 'Imparfait' ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {item.tense}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">« {item.text} »</p>
                  <p className="text-xs text-slate-600 mt-1">{item.why}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="u2g-block">
            <h3 className="u2g-block-title">
              <span className="u2g-step">3</span> Modèles de conjugaison pour raconter
            </h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {RECIT_CONJ_MODELS.map((m, idx) => (
                <button
                  key={m.inf}
                  type="button"
                  onClick={() => setSelectedRecitVerbIdx(idx)}
                  className={`u2g-chip ${idx === selectedRecitVerbIdx ? 'active' : ''}`}
                >
                  <span className="v">{m.inf}</span>
                  <span className="t">Auxiliaire : {m.aux}</span>
                </button>
              ))}
            </div>

            <div className="u2g-detail">
              <div className="u2g-tip">💡 <strong>Règle :</strong> {currentRecitVerb.note}</div>
              <div className="u2g-conj">
                {PRONOUN_LABELS.map((pr, idx) => (
                  <div key={pr}>
                    <div className="pr">{pr}</div>
                    <div className="fm" style={{ fontSize: '0.96rem' }}>
                      {currentRecitVerb.imparfait[idx]}
                    </div>
                    <div className="en" style={{ fontSize: '0.82rem', color: '#047857', marginTop: '0.2rem' }}>
                      {currentRecitVerb.pc[idx]}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600 font-semibold flex items-center gap-1.5">
                <HelpCircle size={14} className="text-indigo-600" />
                En bleu : Imparfait • En vert : Passé composé
              </p>
            </div>
          </section>

          {renderQuizBlock(RECIT_QUIZ)}
        </div>
      )}
    </div>
  );
}
