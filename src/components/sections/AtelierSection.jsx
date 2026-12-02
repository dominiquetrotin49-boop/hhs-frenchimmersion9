import React, { useState, useEffect } from 'react';
import MystereAuPasse from '../games/MystereAuPasse';
import SauvetageEnImage from '../games/SauvetageEnImage';
import AtelierEcritureReprise from '../games/AtelierEcritureReprise';
import WritingPrompt from '../games/WritingPrompt';
import ExpressionOrale from '../games/ExpressionOrale';
import CrosswordSection from './CrosswordSection';
import HeroCrosswordSection from './HeroCrosswordSection';
import Unit2CrosswordSection from './Unit2CrosswordSection';
import Unit2FillInBlanksSection from './Unit2FillInBlanksSection';
import Unit3PracticeSection from './Unit3PracticeSection';
import Unit3MuseeSection from './Unit3MuseeSection';
import JeuxSection from './JeuxSection';
import './AtelierSection.css';

export default function AtelierSection({ chapterId, vocabulary }) {
  const isReprise = !chapterId || chapterId === 'unite-reprise';
  const isUnit2 = chapterId === 'unite-2';
  const isUnit3 = chapterId === 'unite-3';

  const TABS = isReprise
    ? [
        {
          id: 'atelier_ecriture',
          title: 'Atelier d\'Écriture Guidée',
          subtitle: 'Verbes au Présent & Prépositions • Boîte à Outils',
          icon: '✍️',
          color: '#0284c7',
          badgeBg: 'rgba(2, 132, 199, 0.12)'
        },
        {
          id: 'recits',
          title: 'Récits Libres',
          subtitle: '4 sujets de rédaction au présent avec IA Feedback',
          icon: '📝',
          color: '#0891b2',
          badgeBg: 'rgba(8, 145, 178, 0.12)'
        },
        {
          id: 'mots_croises',
          title: 'Mots Croisés',
          subtitle: '7 grilles interactives (Verbes, Prépositions & Clés)',
          icon: '🧩',
          color: '#d97706',
          badgeBg: 'rgba(217, 119, 6, 0.12)'
        },
        {
          id: 'jeux',
          title: 'Salle d\'Arcade & Quêtes',
          subtitle: 'Speed-Runner, Boss Battle, Tour Défense, RPG...',
          icon: '🎮',
          color: '#e11d48',
          badgeBg: 'rgba(225, 29, 72, 0.12)'
        }
      ]
    : isUnit2
    ? [
        {
          id: 'jeux',
          title: 'The Citadel — Exploration',
          subtitle: 'Mode Exploration • Énigmes & Donjon',
          icon: '🏰',
          color: '#d4af37',
          badgeBg: 'rgba(212, 175, 55, 0.15)'
        },
        {
          id: 'textes_trous',
          title: 'Textes à Trous (3 Activités)',
          subtitle: 'Vocabulaire, Impératif & Subjonctif',
          icon: '✏️',
          color: '#059669',
          badgeBg: 'rgba(5, 150, 105, 0.12)'
        },
        {
          id: 'recits',
          title: 'Atelier d\'Écriture',
          subtitle: '3 sujets : Impératif, Subjonctif & Bien-être',
          icon: '📝',
          color: '#0891b2',
          badgeBg: 'rgba(8, 145, 178, 0.12)'
        },
        {
          id: 'expression_orale',
          title: 'Expression Orale',
          subtitle: 'Message vocal (45–60s) & Rétroaction IA',
          icon: '🎙️',
          color: '#4f46e5',
          badgeBg: 'rgba(79, 70, 229, 0.12)'
        },
        {
          id: 'mots_croises',
          title: 'Mots Croisés',
          subtitle: '4 grilles : Impératif & Subjonctif',
          icon: '🧩',
          color: '#7c3aed',
          badgeBg: 'rgba(124, 58, 237, 0.12)'
        }
      ]
    : isUnit3
    ? [
        {
          id: 'exercices_u3',
          title: 'Activités & Témoignages',
          subtitle: 'Portraits, Pronominaux, Récits & Stéréotypes',
          icon: '🧩',
          color: '#4f46e5',
          badgeBg: 'rgba(79, 70, 229, 0.12)'
        },
        {
          id: 'musee_u3',
          title: 'Mon Musée Personnel',
          subtitle: 'Projet final, Rubrique & Boîte à Outils',
          icon: '🏛️',
          color: '#059669',
          badgeBg: 'rgba(5, 150, 105, 0.12)'
        },
        {
          id: 'recits',
          title: 'Atelier d\'Écriture',
          subtitle: '3 sujets : Objet, Souvenir & Stéréotypes',
          icon: '📝',
          color: '#0891b2',
          badgeBg: 'rgba(8, 145, 178, 0.12)'
        },
        {
          id: 'mots_croises',
          title: 'Mots Croisés',
          subtitle: 'Grilles de révision grammaticale',
          icon: '🔤',
          color: '#7c3aed',
          badgeBg: 'rgba(124, 58, 237, 0.12)'
        },
        {
          id: 'jeux',
          title: 'Salle d\'Arcade & Quêtes',
          subtitle: 'Jeux de vocabulaire et d\'évasion',
          icon: '🎮',
          color: '#d97706',
          badgeBg: 'rgba(217, 119, 6, 0.12)'
        }
      ]
    : [
        {
          id: 'sauvetage',
          title: 'Sauvetage en Image',
          subtitle: 'Spider-Man & Superman • Récit d\'action guidé',
          icon: '🦸‍♂️',
          color: '#e11d48',
          badgeBg: 'rgba(225, 29, 72, 0.12)'
        },
        {
          id: 'mystere',
          title: 'Mystère au Passé',
          subtitle: 'Récit d\'événement inattendu guidé',
          icon: '✍️',
          color: '#0284c7',
          badgeBg: 'rgba(2, 132, 199, 0.12)'
        },
        {
          id: 'recits',
          title: 'Récits Héroïques',
          subtitle: '4 sujets de rédaction avec IA Feedback',
          icon: '📝',
          color: '#0891b2',
          badgeBg: 'rgba(8, 145, 178, 0.12)'
        },
        {
          id: 'mots_croises',
          title: 'Mots Croisés',
          subtitle: '5 grilles interactives (Héros & Anti-héros)',
          icon: '🧩',
          color: '#7c3aed',
          badgeBg: 'rgba(124, 58, 237, 0.12)'
        },
        {
          id: 'jeux',
          title: 'Salle d\'Arcade & Quêtes',
          subtitle: 'Château Évasion, Donjon, Tour des Ombres...',
          icon: '🎮',
          color: '#d97706',
          badgeBg: 'rgba(217, 119, 6, 0.12)'
        }
      ];

  const [activeTab, setActiveTab] = useState(
    isReprise ? 'atelier_ecriture' : isUnit2 ? 'jeux' : isUnit3 ? 'exercices_u3' : 'sauvetage'
  );

  useEffect(() => {
    setActiveTab(isReprise ? 'atelier_ecriture' : isUnit2 ? 'jeux' : isUnit3 ? 'exercices_u3' : 'sauvetage');
  }, [chapterId, isReprise, isUnit2, isUnit3]);

  return (
    <div className="atelier-container fade-in">
      {/* Tab Selector */}
      <div className="atelier-nav-bar">
        {TABS.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`atelier-nav-btn ${isActive ? 'active' : ''}`}
              style={{
                borderColor: isActive ? tab.color : 'rgba(0, 0, 0, 0.08)'
              }}
            >
              <div
                className="atelier-btn-icon"
                style={{
                  background: isActive ? tab.badgeBg : '#f8fafc',
                  border: `1px solid ${isActive ? tab.color + '44' : 'rgba(0, 0, 0, 0.04)'}`
                }}
              >
                {tab.icon}
              </div>
              <div>
                <span className="atelier-btn-title" style={{ color: isActive ? tab.color : '#0f172a' }}>
                  {tab.title}
                </span>
                <span className="atelier-btn-sub">{tab.subtitle}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Tab View */}
      <div className="atelier-subpanel-card animate-fade-in">
        {activeTab === 'atelier_ecriture' && (
          <AtelierEcritureReprise />
        )}

        {activeTab === 'sauvetage' && (
          <SauvetageEnImage />
        )}

        {activeTab === 'mystere' && (
          <MystereAuPasse />
        )}

        {activeTab === 'textes_trous' && (
          <Unit2FillInBlanksSection />
        )}

        {activeTab === 'exercices_u3' && (
          <Unit3PracticeSection />
        )}

        {activeTab === 'musee_u3' && (
          <Unit3MuseeSection onNavigateTab={setActiveTab} />
        )}

        {activeTab === 'recits' && (
          <WritingPrompt chapterId={chapterId} unitId={isReprise ? 'unite-reprise' : chapterId || '1'} />
        )}

        {activeTab === 'expression_orale' && (
          <ExpressionOrale />
        )}

        {activeTab === 'mots_croises' && (
          isReprise ? <CrosswordSection /> : isUnit2 ? <Unit2CrosswordSection /> : <HeroCrosswordSection chapterId={chapterId} />
        )}

        {activeTab === 'jeux' && (
          <JeuxSection chapterId={chapterId || (isReprise ? 'unite-reprise' : 'unite-1')} vocabulary={vocabulary} />
        )}
      </div>
    </div>
  );
}
