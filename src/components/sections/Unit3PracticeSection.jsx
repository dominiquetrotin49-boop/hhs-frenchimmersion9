import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  HelpCircle,
  Award,
  MessageSquare,
  BookOpen,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  PORTRAITS_ACTIVITY,
  PRONOMINAUX_ACTIVITY,
  STORY_ACTIVITY,
  TESTIMONIALS,
  VOCAB_IN_CONTEXT,
  STEREOTYPE_SORT,
  DISCUSSION_PROMPTS
} from '../../data/unit3Data';

const FRENCH_ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ'];

const ACTIVITY_TABS = [
  { id: 'portraits', label: '1. Portraits (Adjectifs)', icon: '🎨' },
  { id: 'pronominaux', label: '2. Verbes pronominaux', icon: '🪞' },
  { id: 'recits', label: '3. Passé composé / Imparfait', icon: '⏳' },
  { id: 'temoignages', label: '4. Témoignages & Stéréotypes', icon: '💬' }
];

const normalizeInput = (val) =>
  String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');

export default function Unit3PracticeSection() {
  const [activeTab, setActiveTab] = useState('portraits');
  const [focusedId, setFocusedId] = useState(null);

  // Activity 1: Portraits
  const [portraitAnswers, setPortraitAnswers] = useState({});
  const [portraitChecked, setPortraitChecked] = useState(false);

  // Activity 2: Pronominaux
  const [pronAnswers, setPronAnswers] = useState({});
  const [pronChecked, setPronChecked] = useState(false);

  // Activity 3: Story completion
  const [activeStoryId, setActiveStoryId] = useState(STORY_ACTIVITY.stories[0].id);
  const [storyAnswers, setStoryAnswers] = useState({});
  const [storyChecked, setStoryChecked] = useState({});
  const [hoveredHint, setHoveredHint] = useState(null);

  // Activity 4: Testimonials & Stereotypes
  const [activeTestimonialId, setActiveTestimonialId] = useState(TESTIMONIALS[0].id);
  const [vfAnswers, setVfAnswers] = useState({});
  const [justAnswers, setJustAnswers] = useState({});
  const [vocabAnswers, setVocabAnswers] = useState({});
  const [sortAnswers, setSortAnswers] = useState({});

  const insertAccent = (char) => {
    if (!focusedId) return;
    if (activeTab === 'portraits') {
      setPortraitAnswers((prev) => ({ ...prev, [focusedId]: (prev[focusedId] || '') + char }));
    } else if (activeTab === 'pronominaux') {
      setPronAnswers((prev) => ({ ...prev, [focusedId]: (prev[focusedId] || '') + char }));
    } else if (activeTab === 'recits') {
      setStoryAnswers((prev) => ({ ...prev, [focusedId]: (prev[focusedId] || '') + char }));
    }
  };

  // Activity 1 helpers
  const isPortraitItemCorrect = (item) => {
    const val = portraitAnswers[item.id] || '';
    if (item.type === 'choice') return val === item.answer;
    return item.answers.some((a) => normalizeInput(a) === normalizeInput(val));
  };

  const allPortraitItems = PORTRAITS_ACTIVITY.portraits.flatMap((p) => p.items);
  const portraitScore = allPortraitItems.filter(isPortraitItemCorrect).length;

  const handleCheckPortraits = () => {
    setPortraitChecked(true);
    if (portraitScore === allPortraitItems.length) {
      confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
    }
  };

  // Activity 2 helpers
  const isPronItemCorrect = (item) => {
    const val = pronAnswers[item.id] || '';
    return item.answers.some((a) => normalizeInput(a) === normalizeInput(val));
  };
  const pronScore = PRONOMINAUX_ACTIVITY.items.filter(isPronItemCorrect).length;

  const handleCheckPron = () => {
    setPronChecked(true);
    if (pronScore === PRONOMINAUX_ACTIVITY.items.length) {
      confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
    }
  };

  // Activity 3 helpers
  const currentStory =
    STORY_ACTIVITY.stories.find((s) => s.id === activeStoryId) || STORY_ACTIVITY.stories[0];
  const storyBlankIds = Object.keys(currentStory.blanks);
  const isStoryBlankCorrect = (bId) => {
    const blank = currentStory.blanks[bId];
    return blank.answers.some((a) => normalizeInput(a) === normalizeInput(storyAnswers[bId] || ''));
  };
  const storyScore = storyBlankIds.filter(isStoryBlankCorrect).length;

  const handleCheckStory = () => {
    setStoryChecked((prev) => ({ ...prev, [currentStory.id]: true }));
    if (storyScore === storyBlankIds.length) {
      confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
    }
  };

  const currentTestimonial =
    TESTIMONIALS.find((t) => t.id === activeTestimonialId) || TESTIMONIALS[0];

  return (
    <div className="space-y-6 fade-in">
      {/* Sub-activity Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ACTIVITY_TABS.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id);
                setFocusedId(null);
              }}
              className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3 ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-md'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50'
              }`}
            >
              <span className="text-xl shrink-0">{t.icon}</span>
              <span className="text-xs sm:text-sm font-extrabold leading-tight">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Accent Bar for fill-in-the-blank tabs */}
      {activeTab !== 'temoignages' && (
        <div className="flex items-center justify-between flex-wrap gap-2 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Accents français (clique dans un champ puis sur un accent) :
          </span>
          <div className="flex flex-wrap gap-1.5">
            {FRENCH_ACCENTS.map((ch) => (
              <button
                key={ch}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insertAccent(ch)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 border border-slate-200 font-bold text-sm text-slate-800 cursor-pointer active:scale-95 transition-all"
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* ACTIVITÉ 1 : PORTRAITS (ADJECTIFS : ACCORDS ET PLACEMENT)         */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'portraits' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-xl font-extrabold text-slate-900">{PORTRAITS_ACTIVITY.title}</h3>
            <p className="text-sm text-slate-600 mt-1">{PORTRAITS_ACTIVITY.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PORTRAITS_ACTIVITY.portraits.map((portrait) => (
              <div key={portrait.name} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3.5">
                <div className="flex items-center gap-2.5 border-b border-slate-200 pb-2.5">
                  <span className="text-2xl">{portrait.icon}</span>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base">{portrait.name}</h4>
                    <p className="text-xs font-semibold text-indigo-600">{portrait.info}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {portrait.items.map((item) => {
                    const right = isPortraitItemCorrect(item);
                    return (
                      <div
                        key={item.id}
                        className={`p-3 rounded-xl border bg-white ${
                          portraitChecked
                            ? right
                              ? 'border-emerald-300 bg-emerald-50/40'
                              : 'border-rose-300 bg-rose-50/40'
                            : 'border-slate-200'
                        }`}
                      >
                        {item.type === 'fill' ? (
                          <div className="text-sm text-slate-800 leading-relaxed font-medium">
                            <span>{item.before}</span>
                            <input
                              type="text"
                              value={portraitAnswers[item.id] || ''}
                              disabled={portraitChecked}
                              onFocus={() => setFocusedId(item.id)}
                              onChange={(e) =>
                                setPortraitAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                              }
                              className="inline-block w-36 px-2.5 py-1 mx-1 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:border-indigo-500 outline-none text-sm font-bold text-slate-900"
                            />
                            <span>{item.after}</span>
                            <span className="ml-1.5 text-xs font-bold text-indigo-600">({item.hint})</span>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <p className="text-sm text-slate-800 font-medium">
                              {item.before} ______ {item.after}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {item.options.map((opt) => {
                                const sel = portraitAnswers[item.id] === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    disabled={portraitChecked}
                                    onClick={() =>
                                      setPortraitAnswers((prev) => ({ ...prev, [item.id]: opt }))
                                    }
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                                      portraitChecked && opt === item.answer
                                        ? 'bg-emerald-600 text-white border-emerald-700'
                                        : portraitChecked && sel && opt !== item.answer
                                        ? 'bg-rose-600 text-white border-rose-700'
                                        : sel
                                        ? 'bg-indigo-600 text-white border-indigo-700'
                                        : 'bg-slate-100 text-slate-800 border-slate-200 hover:border-indigo-300'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {portraitChecked && (
                          <div
                            className={`mt-2 text-xs font-semibold flex items-start gap-1.5 ${
                              right ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {right ? (
                              <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                            ) : (
                              <XCircle size={14} className="shrink-0 mt-0.5" />
                            )}
                            <span>
                              {!right && (
                                <strong className="mr-1">
                                  Réponse : {item.type === 'choice' ? item.answer : item.answers[0]} —
                                </strong>
                              )}
                              {item.explanation}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-slate-200">
            {portraitChecked ? (
              <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-xl font-extrabold text-sm text-indigo-800">
                <Award size={18} />
                <span>
                  Résultat : {portraitScore} / {allPortraitItems.length}
                </span>
              </div>
            ) : (
              <span className="text-xs text-slate-500 font-medium">
                Complète les 4 portraits puis vérifie tes réponses.
              </span>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setPortraitAnswers({});
                  setPortraitChecked(false);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={15} /> Recommencer
              </button>
              {!portraitChecked && (
                <button
                  type="button"
                  onClick={handleCheckPortraits}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <CheckCircle2 size={15} /> Vérifier
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* ACTIVITÉ 2 : DYNAMIQUES FAMILIALES (VERBES PRONOMINAUX)           */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'pronominaux' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-xl font-extrabold text-slate-900">{PRONOMINAUX_ACTIVITY.title}</h3>
            <p className="text-sm text-slate-600 mt-1">{PRONOMINAUX_ACTIVITY.subtitle}</p>
          </div>

          <div className="space-y-3">
            {PRONOMINAUX_ACTIVITY.items.map((item, idx) => {
              const right = isPronItemCorrect(item);
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border ${
                    pronChecked
                      ? right
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-rose-300 bg-rose-50/40'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="flex-1 text-sm text-slate-800 font-medium leading-relaxed">
                      <span>{item.before}</span>
                      <input
                        type="text"
                        value={pronAnswers[item.id] || ''}
                        disabled={pronChecked}
                        onFocus={() => setFocusedId(item.id)}
                        onChange={(e) => setPronAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        className={`inline-block px-3 py-1 mx-1 rounded-lg border border-slate-300 bg-white focus:border-indigo-500 outline-none text-sm font-bold text-slate-900 ${
                          item.wide ? 'w-full sm:w-80 mt-1' : 'w-44'
                        }`}
                      />
                      <span>{item.after}</span>
                      <span className="ml-1.5 text-xs font-bold text-indigo-600">({item.hint})</span>

                      {pronChecked && (
                        <div
                          className={`mt-2 text-xs font-semibold flex items-start gap-1.5 ${
                            right ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {right ? (
                            <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                          ) : (
                            <XCircle size={14} className="shrink-0 mt-0.5" />
                          )}
                          <span>
                            {!right && <strong className="mr-1">Correction : {item.answers[0]} —</strong>}
                            {item.explanation}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-slate-200">
            {pronChecked ? (
              <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-xl font-extrabold text-sm text-indigo-800">
                <Award size={18} />
                <span>
                  Résultat : {pronScore} / {PRONOMINAUX_ACTIVITY.items.length}
                </span>
              </div>
            ) : (
              <span className="text-xs text-slate-500 font-medium">
                Attention aux accords avec « être » et aux négations !
              </span>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setPronAnswers({});
                  setPronChecked(false);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={15} /> Recommencer
              </button>
              {!pronChecked && (
                <button
                  type="button"
                  onClick={handleCheckPron}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <CheckCircle2 size={15} /> Vérifier
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* ACTIVITÉ 3 : RÉCITS À COMPLÉTER (PASSÉ COMPOSÉ VS IMPARFAIT)      */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'recits' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-start justify-between flex-wrap gap-3 border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">{STORY_ACTIVITY.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{STORY_ACTIVITY.subtitle}</p>
            </div>
            <div className="flex gap-2">
              {STORY_ACTIVITY.stories.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setActiveStoryId(st.id);
                    setHoveredHint(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-all ${
                    activeStoryId === st.id
                      ? 'bg-indigo-600 text-white border-indigo-700'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {st.icon} {st.title}
                </button>
              ))}
            </div>
          </div>

          {hoveredHint && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 flex items-center gap-2">
              <HelpCircle size={15} className="text-amber-600 shrink-0" />
              <span>
                <strong>Indice ({hoveredHint.inf}) :</strong> {hoveredHint.hint}
              </span>
            </div>
          )}

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
              <span>{currentStory.icon}</span>
              <span>{currentStory.title}</span>
            </h4>

            {currentStory.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-base text-slate-800 leading-loose font-medium">
                {para.map((seg, sIdx) => {
                  if (seg.t !== undefined) return <span key={sIdx}>{seg.t}</span>;
                  const blank = currentStory.blanks[seg.b];
                  const isChecked = !!storyChecked[currentStory.id];
                  const right = isStoryBlankCorrect(seg.b);
                  return (
                    <span key={sIdx} className="inline-flex items-center gap-1 mx-1 align-baseline">
                      <input
                        type="text"
                        value={storyAnswers[seg.b] || ''}
                        disabled={isChecked}
                        onFocus={() => {
                          setFocusedId(seg.b);
                          setHoveredHint(blank);
                        }}
                        onMouseEnter={() => setHoveredHint(blank)}
                        onChange={(e) => setStoryAnswers((prev) => ({ ...prev, [seg.b]: e.target.value }))}
                        title={blank.hint}
                        className={`w-32 px-2.5 py-0.5 rounded-lg border-2 text-sm font-bold outline-none ${
                          isChecked
                            ? right
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                              : 'border-rose-500 bg-rose-50 text-rose-800'
                            : 'border-indigo-300 bg-white focus:border-indigo-600 text-slate-900'
                        }`}
                      />
                      <span className="text-xs font-bold text-indigo-600">({blank.inf})</span>
                    </span>
                  );
                })}
              </p>
            ))}
          </div>

          {/* Explanations on check */}
          {storyChecked[currentStory.id] && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {storyBlankIds.map((bId) => {
                const blank = currentStory.blanks[bId];
                const right = isStoryBlankCorrect(bId);
                return (
                  <div
                    key={bId}
                    className={`p-3 rounded-xl border text-xs ${
                      right ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    <div className="font-extrabold flex items-center gap-1.5">
                      {right ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                      <span>
                        {blank.inf} → {blank.answers[0]} ({blank.tense})
                      </span>
                    </div>
                    <p className="mt-1">{blank.explanation}</p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-slate-200">
            {storyChecked[currentStory.id] ? (
              <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-xl font-extrabold text-sm text-indigo-800">
                <Award size={18} />
                <span>
                  Résultat : {storyScore} / {storyBlankIds.length}
                </span>
              </div>
            ) : (
              <span className="text-xs text-slate-500 font-medium">
                Survole ou clique dans une case pour afficher l'indice temps/contexte.
              </span>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setStoryAnswers((prev) => {
                    const next = { ...prev };
                    storyBlankIds.forEach((id) => delete next[id]);
                    return next;
                  });
                  setStoryChecked((prev) => ({ ...prev, [currentStory.id]: false }));
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={15} /> Recommencer ce récit
              </button>
              {!storyChecked[currentStory.id] && (
                <button
                  type="button"
                  onClick={handleCheckStory}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <CheckCircle2 size={15} /> Vérifier ce récit
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* ACTIVITÉ 4 : SYNTHÈSE — TÉMOIGNAGES & STÉRÉOTYPES                 */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'temoignages' && (
        <div className="space-y-6">
          {/* Testimonials + Vrai/Faux with Justification */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <BookOpen size={20} className="text-indigo-600" />
                  Témoignages de jeunes francophones
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Lis les deux témoignages, puis réponds aux affirmations « Vrai / Faux » en choisissant la preuve du texte.
                </p>
              </div>
              <div className="flex gap-2">
                {TESTIMONIALS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTestimonialId(t.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                      activeTestimonialId === t.id
                        ? 'bg-indigo-600 text-white border-indigo-700'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {t.icon} {t.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{currentTestimonial.icon}</span>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-base">{currentTestimonial.name}</h4>
                  <p className="text-xs font-bold text-indigo-600">{currentTestimonial.info}</p>
                </div>
              </div>
              {currentTestimonial.paragraphs.map((p, i) => (
                <p key={i} className="text-sm text-slate-800 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-wider text-indigo-700">
                Vrai ou Faux avec justification
              </h4>
              {currentTestimonial.questions.map((q, idx) => {
                const vfSel = vfAnswers[q.id];
                const justSel = justAnswers[q.id];
                const vfRight = vfSel === q.truth;
                const justRight = justSel === q.correctJustification;
                return (
                  <div key={q.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <p className="text-sm font-bold text-slate-900">
                      {idx + 1}. {q.statement}
                    </p>
                    <div className="flex gap-2">
                      {[true, false].map((val) => (
                        <button
                          key={String(val)}
                          type="button"
                          disabled={vfSel !== undefined}
                          onClick={() => setVfAnswers((prev) => ({ ...prev, [q.id]: val }))}
                          className={`px-4 py-1.5 rounded-lg text-xs font-extrabold border cursor-pointer ${
                            vfSel !== undefined && val === q.truth
                              ? 'bg-emerald-600 text-white border-emerald-700'
                              : vfSel === val && val !== q.truth
                              ? 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-800 border-slate-300 hover:border-indigo-400'
                          }`}
                        >
                          {val ? 'Vrai' : 'Faux'}
                        </button>
                      ))}
                    </div>

                    {vfSel !== undefined && (
                      <div className="space-y-2 pt-2 border-t border-slate-200">
                        <span className="text-xs font-bold text-slate-700 block">
                          Quelle phrase du texte justifie cette réponse ?
                        </span>
                        <div className="space-y-1.5">
                          {q.justifications.map((j, jIdx) => (
                            <button
                              key={jIdx}
                              type="button"
                              disabled={justSel !== undefined}
                              onClick={() => setJustAnswers((prev) => ({ ...prev, [q.id]: jIdx }))}
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                                justSel !== undefined && jIdx === q.correctJustification
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                                  : justSel === jIdx && jIdx !== q.correctJustification
                                  ? 'bg-rose-50 border-rose-400 text-rose-900'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                              }`}
                            >
                              {j}
                            </button>
                          ))}
                        </div>
                        {justSel !== undefined && (
                          <p
                            className={`text-xs font-bold ${
                              vfRight && justRight ? 'text-emerald-700' : 'text-amber-800'
                            }`}
                          >
                            💡 {q.explanation}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Vocabulary in Context & Stereotype Sorting */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles size={18} className="text-indigo-600" />
                Vocabulaire en contexte
              </h4>
              {VOCAB_IN_CONTEXT.map((vc) => {
                const sel = vocabAnswers[vc.id];
                return (
                  <div key={vc.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <p className="text-xs font-bold text-slate-800">{vc.text}</p>
                    <p className="text-[11px] font-extrabold text-indigo-700">Que signifie « {vc.word} » ?</p>
                    <div className="space-y-1.5">
                      {vc.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={sel !== undefined}
                          onClick={() => setVocabAnswers((prev) => ({ ...prev, [vc.id]: oIdx }))}
                          className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                            sel !== undefined && oIdx === vc.correct
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                              : sel === oIdx && oIdx !== vc.correct
                              ? 'bg-rose-50 border-rose-400 text-rose-900'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {sel !== undefined && <p className="text-xs text-slate-600 font-medium">✔ {vc.explanation}</p>}
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h4 className="text-base font-extrabold text-slate-900">
                ⚖️ Déconstruction : Stéréotype, Préjugé ou Fait ?
              </h4>
              {STEREOTYPE_SORT.map((ss) => {
                const sel = sortAnswers[ss.id];
                return (
                  <div key={ss.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <p className="text-xs font-bold text-slate-900">{ss.statement}</p>
                    <div className="flex flex-wrap gap-2">
                      {ss.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          disabled={sel !== undefined}
                          onClick={() => setSortAnswers((prev) => ({ ...prev, [ss.id]: opt }))}
                          className={`px-3 py-1 rounded-lg text-xs font-extrabold border cursor-pointer ${
                            sel !== undefined && opt === ss.correct
                              ? 'bg-emerald-600 text-white border-emerald-700'
                              : sel === opt && opt !== ss.correct
                              ? 'bg-rose-600 text-white border-rose-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-indigo-400'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {sel !== undefined && <p className="text-xs text-slate-700 font-medium">💡 {ss.explanation}</p>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Discussion Prompts */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <MessageSquare size={18} className="text-indigo-600" />
              Questions de discussion &amp; jeux de rôle en binôme
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DISCUSSION_PROMPTS.map((dp) => (
                <div key={dp.id} className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-2">
                  <h5 className="font-extrabold text-sm text-indigo-900">{dp.title}</h5>
                  <p className="text-xs text-slate-700 font-medium">{dp.prompt}</p>
                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 block">
                      Amorces pour répondre :
                    </span>
                    {dp.starters.map((st) => (
                      <p key={st} className="text-xs italic text-slate-700">
                        • {st}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
