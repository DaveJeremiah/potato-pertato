import React, { useState } from 'react';
import { useVillage, playSpinTick, playFanfare } from '../context/VillageContext';
import { useTheme } from '../context/ThemeContext';
import {
  Trophy,
  Sparkles,
  ShieldCheck,
  RotateCcw,
  UserPlus,
  Trash2,
  Volume2,
  Dices,
  Flame,
  Award,
  Crown,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Shuffle,
  Users,
  ScrollText,
  Calendar,
  History,
  CheckSquare,
  Square,
  ArrowRight,
  Plus
} from 'lucide-react';

export default function VillageHub() {
  const { isDark } = useTheme();
  const {
    squads,
    totalBerries,
    targetBerries,
    awardBerries,
    resetWeeklyBerries,
    addMember,
    removeMember,
    resetToDefaultRoster,
    captains,
    ancientCode,
    history,
    completedQuests,
    toggleQuest
  } = useVillage();

  // Active Hub Tab: 'squads' | 'summoner' | 'roadmap' | 'code' | 'history' | 'manage'
  const [activeTab, setActiveTab] = useState('squads');

  // New Student Form State
  const [targetSquadId, setTargetSquadId] = useState('brainy');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentRole, setNewStudentRole] = useState('Grammar Scout');
  const [newStudentBadge, setNewStudentBadge] = useState('✦ SCOUT');

  // Modals & Banners
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [battleCryAlert, setBattleCryAlert] = useState(false);
  const [squadChantAlert, setSquadChantAlert] = useState(null);

  // Smartboard Summoner State
  const [summonMode, setSummonMode] = useState('student'); // 'student' | 'squad'
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedPick, setSelectedPick] = useState(null);

  const progressPercent = Math.min(100, Math.round((totalBerries / targetBerries) * 100));

  // Milestone message for Gargamel's curse
  const getCurseStatus = () => {
    if (totalBerries >= 20) {
      return {
        badge: '🏆 CURSE BROKEN! VICTORY!',
        headline: 'Gargamel is Defeated!',
        text: 'Friday Movie & Smurf Story Picnic Unlocked for the ENTIRE Class!',
        color: '#10B981',
        bg: isDark ? '#064E3B' : '#D1FAE5',
        border: '#10B981'
      };
    }
    if (totalBerries >= 15) {
      return {
        badge: '⚡ POWER SURGING — FINAL PUSH!',
        headline: 'Gargamel’s Spell Collapsing!',
        text: 'Just 5 more berries to shatter the weekly curse! All squads on deck!',
        color: '#F59E0B',
        bg: isDark ? '#451A03' : '#FEF3C7',
        border: '#F59E0B'
      };
    }
    if (totalBerries >= 10) {
      return {
        badge: '🛡️ HALFWAY SHIELD ACTIVATED!',
        headline: 'Village Defenses Glowing Strong',
        text: 'Halfway mark reached! Keep cracking comprehension and grammar tasks!',
        color: '#3B82F6',
        bg: isDark ? '#1E3A8A' : '#DBEAFE',
        border: '#3B82F6'
      };
    }
    return {
      badge: '🧙‍♂️ GARGAMEL’S WEEKLY CURSE ACTIVE',
      headline: 'Defend Smurf Village!',
      text: 'Collect 20 Smurfberries by Thursday through sharp classwork to break the curse!',
      color: '#EF4444',
      bg: isDark ? '#450A0A' : '#FEE2E2',
      border: '#EF4444'
    };
  };

  const status = getCurseStatus();

  // Trigger Class-Wide Battle Cry
  const triggerBattleCry = () => {
    playFanfare();
    setBattleCryAlert(true);
    setTimeout(() => setBattleCryAlert(false), 4000);
  };

  // Trigger Squad Chant Toast
  const triggerSquadChant = (sq) => {
    setSquadChantAlert(sq);
    setTimeout(() => setSquadChantAlert(null), 3800);
  };

  // Smartboard "Who's Up?" Summoner
  const handleSummon = () => {
    setIsSpinning(true);
    setSelectedPick(null);

    let counter = 0;
    const allMembersWithSquad = squads.flatMap((sq) =>
      sq.members.map((m) => ({
        ...m,
        squadId: sq.id,
        squadName: sq.name,
        squadColor: sq.accentColor,
        mascot: sq.mascot,
        image: sq.image
      }))
    );

    const spinInterval = setInterval(() => {
      counter++;
      playSpinTick();

      if (summonMode === 'squad') {
        const randSq = squads[Math.floor(Math.random() * squads.length)];
        setSelectedPick({ type: 'squad', data: randSq });
      } else {
        const randM = allMembersWithSquad[Math.floor(Math.random() * allMembersWithSquad.length)];
        setSelectedPick({ type: 'student', data: randM });
      }

      if (counter >= 16) {
        clearInterval(spinInterval);
        setIsSpinning(false);
        playFanfare();
      }
    }, 85);
  };

  const handleAddStudentSubmit = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    addMember(targetSquadId, newStudentName.trim(), newStudentRole, newStudentBadge);
    setNewStudentName('');
  };

  // Cambridge Grade 4 English Term 2 Language Quests Roadmap
  const languageQuests = [
    {
      week: 'Week 1',
      title: "Unit 4: Harry's Mad & Book Anatomy (LB pp. 96–108)",
      desc: 'Master blurbs, the 5-stage story recipe, direct speech rules, and homophones.',
      items: [
        { id: 'w1_q1', text: 'Identify the 4 jobs of a book blurb (p. 96 speech bubbles)', points: 2 },
        { id: 'w1_q2', text: 'Sequence the 6 muddled plot events in chronological order (LB p. 103)', points: 2 },
        { id: 'w1_q3', text: 'Apply the 4 direct speech rules: comma, capitals & new lines (LB p. 98)', points: 2 },
        { id: 'w1_q4', text: 'Draft story ending leading to "Call me Dad," said Mad (LB p. 104)', points: 2 },
        { id: 'w1_q5', text: 'Spell and use homophones correctly: hoarse vs. horse (LB p. 108)', points: 2 }
      ]
    },
    {
      week: 'Week 2',
      title: 'Unit 4: Doctor Dolittle, Fables & Verb Agreement (LB pp. 117–127)',
      desc: 'Master 1st vs 3rd person narrative viewpoint, subject–verb agreement & verb "to be" (pp. 121–122), and animal fable morals.',
      items: [
        { id: 'w2_q1', text: 'Identify 1st-person ("I", "my") vs 3rd-person narration in Doctor Dolittle (LB pp. 120–121)', points: 2 },
        { id: 'w2_q2', text: 'Apply subject–verb agreement rules: singular takes -s, plural takes no -s (LB p. 122)', points: 2 },
        { id: 'w2_q3', text: 'Complete the irregular verb "to be" table in past, present & future tenses (LB p. 122)', points: 2 },
        { id: 'w2_q4', text: 'Match traditional proverbs to animal fables like The Scorpion and the Frog (LB pp. 123–125)', points: 2 },
        { id: 'w2_q5', text: 'Form antonyms with negative prefixes un-, dis-, im-, in- (LB p. 277)', points: 2 }
      ]
    },
    {
      week: 'Week 3',
      title: 'Unit 4: Fables & The Power of Words',
      desc: 'Analyze moral fables (Scorpion & Frog), character motivation, and dialogue punctuation.',
      items: [
        { id: 'w3_q1', text: 'Identify the moral/lesson hidden within an animal fable', points: 2 },
        { id: 'w3_q2', text: 'Explain how character motives shape the climax and resolution', points: 2 },
        { id: 'w3_q3', text: 'Proofread and fix 5 scrambled speech mark sentences', points: 2 }
      ]
    },
    {
      week: 'Week 4',
      title: 'Unit 5: The Mummy Mystery & News Reports',
      desc: 'Structure formal recount headlines, the 5 Ws, and facts vs opinions.',
      items: [
        { id: 'w4_q1', text: 'Write a punchy, alliterative news headline', points: 2 },
        { id: 'w4_q2', text: 'Extract Who, What, Where, When, and Why from a discovery report', points: 2 },
        { id: 'w4_q3', text: 'Sort 6 report statements into Facts vs Opinions', points: 2 }
      ]
    }
  ];

  return (
    <div className="village-hub-page" style={{ maxWidth: '1360px', margin: '0 auto', padding: '0.5rem 0.5rem 4rem 0.5rem' }}>
      {/* =========================================================
          1. MASTER DEFENSE BANNER & LIVE CURSE WALL METER
         ========================================================= */}
      <div
        className="retro-window"
        style={{
          padding: '1.75rem',
          backgroundColor: isDark ? '#16192B' : '#FFFDF9',
          border: '3px solid var(--border-ink)',
          borderRadius: '24px',
          boxShadow: '7px 7px 0px var(--shadow-ink)',
          marginBottom: '1.75rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
              <span className="retro-pill-dark" style={{ fontSize: '0.74rem', padding: '0.2rem 0.65rem' }}>
                GRADE 4 CAMBRIDGE ENGLISH
              </span>
              <span
                style={{
                  backgroundColor: 'var(--card-purple)',
                  border: '1.5px solid var(--border-ink)',
                  borderRadius: '999px',
                  padding: '0.2rem 0.75rem',
                  fontSize: '0.74rem',
                  fontWeight: 900,
                  color: 'var(--text-primary)'
                }}
              >
                CLASSROOM SQUAD HQ
              </span>
              <span
                style={{
                  backgroundColor: status.bg,
                  color: status.color,
                  border: `1.5px solid ${status.border}`,
                  borderRadius: '999px',
                  padding: '0.2rem 0.75rem',
                  fontSize: '0.74rem',
                  fontWeight: 900
                }}
              >
                {status.badge}
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                margin: 0,
                lineHeight: 1.15
              }}
            >
              Smurf Village Defense Headquarters
            </h1>
            <p
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: 'var(--text-secondary)',
                margin: '0.4rem 0 0 0'
              }}
            >
              Defeat Gargamel's Weekly Grammar Curse • 4 Squads United in Daily Classroom Practice
            </p>
          </div>

          {/* Quick Hub Actions */}
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={triggerBattleCry}
              className="retro-btn-primary"
              style={{
                backgroundColor: '#2329D6',
                borderRadius: '999px',
                padding: '0.7rem 1.35rem',
                fontSize: '0.92rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                cursor: 'pointer'
              }}
              title="Trigger Classroom Battle Chant"
            >
              <Volume2 size={18} />
              <span>Battle Cry: "SMURF IT, DONE!"</span>
            </button>

            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="retro-btn-outline"
              style={{
                borderRadius: '999px',
                padding: '0.68rem 1.1rem',
                fontSize: '0.86rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
              title="Reset berries for a fresh school week"
            >
              <RotateCcw size={15} />
              <span>Reset Week</span>
            </button>
          </div>
        </div>

        {/* Battle Cry Alert Toast */}
        {battleCryAlert && (
          <div
            style={{
              marginTop: '1.25rem',
              backgroundColor: 'var(--card-yellow)',
              border: '2.5px solid var(--border-ink)',
              borderRadius: '16px',
              padding: '0.9rem 1.5rem',
              boxShadow: '4px 4px 0px var(--shadow-ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              animation: 'popIn 0.3s ease'
            }}
          >
            <Sparkles size={22} color="#2329D6" />
            <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-primary)' }}>
              📣 CLASS CHANT: "SMURF IT, DONE!" — Break Gargamel’s Curse!
            </span>
            <Sparkles size={22} color="#2329D6" />
          </div>
        )}

        {/* Individual Squad Chant Alert Toast */}
        {squadChantAlert && (
          <div
            style={{
              marginTop: '1.25rem',
              backgroundColor: squadChantAlert.bgLight,
              border: `2.5px solid ${squadChantAlert.accentColor}`,
              borderRadius: '16px',
              padding: '0.9rem 1.5rem',
              boxShadow: '4px 4px 0px var(--shadow-ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              animation: 'popIn 0.3s ease'
            }}
          >
            <span style={{ fontSize: '1.6rem' }}>{squadChantAlert.mascot.includes('Brainy') ? '👓' : squadChantAlert.mascot.includes('Dreamy') ? '🌙' : squadChantAlert.mascot.includes('Harmony') ? '🎵' : '🍀'}</span>
            <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#000000' }}>
              {squadChantAlert.name}: "{squadChantAlert.chant}"
            </span>
          </div>
        )}

        {/* LIVE WALL METER (0–20 BERRIES) */}
        <div
          style={{
            marginTop: '1.5rem',
            padding: '1.25rem',
            backgroundColor: isDark ? 'rgba(0,0,0,0.3)' : 'var(--surface-alt)',
            border: '2px solid var(--border-ink)',
            borderRadius: '20px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '0.85rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="retro-pill-dark" style={{ fontSize: '0.7rem' }}>
                  WALL METER
                </span>
                <span style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
                  Goal: 20 Smurfberries by Thursday
                </span>
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                {status.headline} — <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{status.text}</span>
              </div>
            </div>

            {/* Total Berries Counter Badge */}
            <div
              style={{
                backgroundColor: 'var(--surface)',
                border: '2.5px solid var(--border-ink)',
                borderRadius: '16px',
                padding: '0.45rem 1.4rem',
                textAlign: 'center',
                boxShadow: '3px 3px 0px var(--shadow-ink)'
              }}
            >
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
                VILLAGE SMURFBERRIES
              </div>
              <div style={{ fontSize: '1.85rem', fontWeight: 900, color: 'var(--cobalt)' }}>
                🫐 {totalBerries} / {targetBerries}
              </div>
            </div>
          </div>

          {/* Meter Bar */}
          <div
            style={{
              position: 'relative',
              height: '24px',
              backgroundColor: isDark ? '#1E293B' : '#E2E8F0',
              borderRadius: '999px',
              border: '2.5px solid var(--border-ink)',
              overflow: 'hidden',
              marginBottom: '1rem'
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                backgroundColor: totalBerries >= 20 ? '#10B981' : totalBerries >= 15 ? '#F59E0B' : '#3B82F6',
                borderRadius: '999px',
                transition: 'width 0.4s ease'
              }}
            />
          </div>

          {/* 4 Milestone Pegs */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '0.65rem',
              textAlign: 'center'
            }}
          >
            {[
              { berries: '0', label: 'Baseline', tag: '🧙‍♂️ Curse Active', active: totalBerries >= 0 },
              { berries: '10', label: 'Halfway Shield', tag: '🛡️ Defenses Up', active: totalBerries >= 10 },
              { berries: '15', label: 'Power Surging', tag: '⚡ Spell Collapsing', active: totalBerries >= 15 },
              { berries: '20', label: 'Curse Shattered', tag: '🏆 Friday Party!', active: totalBerries >= 20 }
            ].map((m, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: m.active
                    ? isDark
                      ? '#1E3A8A'
                      : '#DBEAFE'
                    : isDark
                      ? 'rgba(255,255,255,0.03)'
                      : 'var(--surface)',
                  border: m.active ? '2px solid var(--cobalt)' : '1.5px solid var(--border-ink)',
                  borderRadius: '12px',
                  padding: '0.6rem 0.4rem',
                  boxShadow: m.active ? '2px 2px 0px var(--shadow-ink)' : 'none'
                }}
              >
                <div style={{ fontSize: '0.9rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                  {m.berries} Berries
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--cobalt)' }}>
                  {m.tag}
                </div>
                <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Supreme Village Leaders (Class Captains) */}
        <div
          style={{
            marginTop: '1.5rem',
            paddingTop: '1.25rem',
            borderTop: '2px dashed var(--border-ink)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1rem'
          }}
        >
          {captains.map((cap) => (
            <div
              key={cap.roleId}
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'var(--surface)',
                border: '2px solid var(--border-ink)',
                borderRadius: '16px',
                padding: '0.85rem 1.15rem',
                display: 'flex',
                gap: '0.85rem',
                alignItems: 'center',
                boxShadow: '3px 3px 0px var(--shadow-ink)'
              }}
            >
              <div
                style={{
                  fontSize: '1.8rem',
                  backgroundColor: cap.roleId === 'papa' ? '#FEE2E2' : '#F3E8FF',
                  border: '2px solid var(--border-ink)',
                  borderRadius: '12px',
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {cap.roleId === 'papa' ? '🧙‍♂️' : '🌸'}
              </div>
              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--cobalt)' }}>
                  {cap.title}
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                  {cap.name}
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  {cap.traits}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          2. UNIFIED HUB NAVIGATION TABS
         ========================================================= */}
      <div
        style={{
          display: 'flex',
          gap: '0.6rem',
          marginBottom: '1.5rem',
          flexWrap: 'wrap'
        }}
      >
        {[
          { id: 'squads', label: '🛡️ Squad Quarters & Points', count: squads.length },
          { id: 'summoner', label: '🎲 Smartboard Summoner' },
          { id: 'roadmap', label: '🗺️ Weekly Language Quests' },
          { id: 'code', label: '📜 The Ancient Village Code' },
          { id: 'history', label: '📜 Berry Chronicle Feed', count: history.length },
          { id: 'manage', label: '⚙️ Manage Rosters' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="retro-btn-outline"
            style={{
              padding: '0.6rem 1.2rem',
              fontSize: '0.9rem',
              borderRadius: '999px',
              backgroundColor: activeTab === tab.id ? 'var(--cobalt)' : 'var(--surface)',
              color: activeTab === tab.id ? '#FFFFFF' : 'var(--text-primary)',
              borderColor: 'var(--border-ink)',
              boxShadow: activeTab === tab.id ? '3px 3px 0px var(--border-ink)' : '2px 2px 0px var(--shadow-ink)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer'
            }}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  backgroundColor: activeTab === tab.id ? 'rgba(255,255,255,0.25)' : 'var(--surface-alt)',
                  color: activeTab === tab.id ? '#FFFFFF' : 'var(--text-secondary)',
                  padding: '0.1rem 0.45rem',
                  borderRadius: '999px',
                  border: '1px solid var(--border-ink)'
                }}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* =========================================================
          TAB 1: THE 4 SQUADS & LIVE POINT BASKETS
         ========================================================= */}
      {activeTab === 'squads' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {squads.map((sq) => (
            <div
              key={sq.id}
              className="retro-card"
              style={{
                backgroundColor: isDark ? sq.bgDark : sq.bgLight,
                border: '3px solid var(--border-ink)',
                borderRadius: '24px',
                padding: '1.4rem',
                boxShadow: '6px 6px 0px var(--shadow-ink)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.15rem'
              }}
            >
              <div>
                {/* Squad Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {sq.image ? (
                      <img
                        src={sq.image}
                        alt={sq.mascot}
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '2.5px solid var(--border-ink)',
                          boxShadow: '2px 2px 0px var(--shadow-ink)'
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '50%',
                          backgroundColor: sq.accentColor,
                          border: '2.5px solid var(--border-ink)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.6rem',
                          color: '#FFFFFF',
                          boxShadow: '2px 2px 0px var(--shadow-ink)'
                        }}
                      >
                        🍀
                      </div>
                    )}
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                        {sq.name}
                      </h3>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          backgroundColor: sq.accentColor,
                          color: '#FFFFFF',
                          padding: '0.12rem 0.55rem',
                          borderRadius: '999px',
                          display: 'inline-block',
                          marginTop: '0.2rem'
                        }}
                      >
                        {sq.mascot}
                      </span>
                    </div>
                  </div>

                  {/* Squad Berry Basket Badge */}
                  <div
                    style={{
                      backgroundColor: 'var(--surface)',
                      border: '2.5px solid var(--border-ink)',
                      borderRadius: '16px',
                      padding: '0.4rem 0.9rem',
                      textAlign: 'center',
                      boxShadow: '3px 3px 0px var(--shadow-ink)'
                    }}
                  >
                    <div style={{ fontSize: '0.66rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
                      SQUAD BERRIES
                    </div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                      🫐 {sq.berries || 0}
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {sq.title}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  {sq.specialty}
                </div>

                {/* Squad Chant with Trigger Button */}
                <div
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1.5px dashed var(--border-ink)',
                    borderRadius: '12px',
                    padding: '0.6rem 0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '1rem'
                  }}
                >
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, fontStyle: 'italic', color: 'var(--text-primary)' }}>
                    📣 "{sq.chant}"
                  </span>
                  <button
                    type="button"
                    onClick={() => triggerSquadChant(sq)}
                    style={{
                      background: 'none',
                      border: '1px solid var(--border-ink)',
                      borderRadius: '8px',
                      padding: '0.2rem 0.5rem',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      backgroundColor: 'var(--surface-alt)'
                    }}
                    title="Cheer with squad chant"
                  >
                    Cheer
                  </button>
                </div>

                {/* Member Roster with Badges */}
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 900, color: 'var(--text-secondary)', marginBottom: '0.45rem', letterSpacing: '0.04em' }}>
                    SQUAD ROSTER & ROLES
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {sq.members.map((m) => (
                      <div
                        key={m.id}
                        style={{
                          backgroundColor: 'var(--surface)',
                          border: '1.5px solid var(--border-ink)',
                          borderRadius: '10px',
                          padding: '0.45rem 0.75rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <span style={{ fontWeight: 800, fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                          {m.name}
                        </span>
                        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 800,
                              padding: '0.12rem 0.45rem',
                              borderRadius: '999px',
                              backgroundColor: m.badge.includes('CAPTAIN')
                                ? '#FBBF24'
                                : m.badge.includes('ANCHOR')
                                  ? sq.accentColor
                                  : 'var(--surface-alt)',
                              color: m.badge.includes('CAPTAIN') || m.badge.includes('ANCHOR') ? '#000000' : 'var(--text-secondary)'
                            }}
                          >
                            {m.badge}
                          </span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                            {m.role}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Smartboard Point Awards */}
              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 900, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                  AWARD SMURFBERRIES (SMARTBOARD)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.45rem' }}>
                  <button
                    type="button"
                    onClick={() => awardBerries(sq.id, 1, 'Quest Solved')}
                    className="retro-btn-outline"
                    style={{
                      padding: '0.55rem 0.4rem',
                      fontSize: '0.8rem',
                      borderRadius: '12px',
                      backgroundColor: 'var(--surface)',
                      justifyContent: 'center',
                      fontWeight: 800
                    }}
                  >
                    🫐 +1 Quest
                  </button>
                  <button
                    type="button"
                    onClick={() => awardBerries(sq.id, 1, 'Oops Bonus! (Self-Corrected Error)')}
                    className="retro-btn-outline"
                    style={{
                      padding: '0.55rem 0.4rem',
                      fontSize: '0.8rem',
                      borderRadius: '12px',
                      backgroundColor: isDark ? '#3D2A00' : '#FEF3C7',
                      borderColor: '#F59E0B',
                      color: isDark ? '#FDE68A' : '#92400E',
                      justifyContent: 'center',
                      fontWeight: 800
                    }}
                  >
                    ✨ +1 Oops!
                  </button>
                  <button
                    type="button"
                    onClick={() => awardBerries(sq.id, 2, 'Grammar Evidence & Proof')}
                    className="retro-btn-outline"
                    style={{
                      padding: '0.55rem 0.4rem',
                      fontSize: '0.8rem',
                      borderRadius: '12px',
                      backgroundColor: isDark ? '#064E3B' : '#D1FAE5',
                      borderColor: '#10B981',
                      color: isDark ? '#A7F3D0' : '#065F46',
                      justifyContent: 'center',
                      fontWeight: 800
                    }}
                  >
                    💡 +2 Proof
                  </button>
                  <button
                    type="button"
                    onClick={() => awardBerries(sq.id, 3, 'Outstanding Collaboration')}
                    className="retro-btn-outline"
                    style={{
                      padding: '0.55rem 0.4rem',
                      fontSize: '0.8rem',
                      borderRadius: '12px',
                      backgroundColor: isDark ? '#2E1065' : '#EDE9FE',
                      borderColor: '#8B5CF6',
                      color: isDark ? '#DDD6FE' : '#5B21B6',
                      justifyContent: 'center',
                      fontWeight: 800
                    }}
                  >
                    🌟 +3 Star
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================
          TAB 2: SMARTBOARD "WHO'S UP?" SUMMONER (RANDOMIZER)
         ========================================================= */}
      {activeTab === 'summoner' && (
        <div
          className="retro-window"
          style={{
            backgroundColor: isDark ? '#141724' : '#FFFFFF',
            border: '3px solid var(--border-ink)',
            borderRadius: '24px',
            padding: '2rem',
            boxShadow: '7px 7px 0px var(--shadow-ink)',
            maxWidth: '820px',
            margin: '0 auto'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--card-purple)', border: '2px solid var(--border-ink)', borderRadius: '999px', padding: '0.3rem 0.9rem', fontSize: '0.8rem', fontWeight: 900, marginBottom: '0.75rem' }}>
              <Shuffle size={16} /> SMARTBOARD ACTIVE PARTICIPATION
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, color: 'var(--text-primary)' }}>
              "Who's Up?" Village Summoner
            </h2>
            <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-secondary)', margin: '0.4rem 0 0 0' }}>
              Spin to randomly summon a student or squad to the Smartboard! Ensures every student has an equal voice.
            </p>
          </div>

          {/* Mode Selector */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
            <button
              type="button"
              onClick={() => { setSummonMode('student'); setSelectedPick(null); }}
              className="retro-btn-outline"
              style={{
                borderRadius: '999px',
                padding: '0.55rem 1.25rem',
                fontSize: '0.88rem',
                backgroundColor: summonMode === 'student' ? 'var(--cobalt)' : 'var(--surface)',
                color: summonMode === 'student' ? '#FFFFFF' : 'var(--text-primary)'
              }}
            >
              👤 Random Student
            </button>
            <button
              type="button"
              onClick={() => { setSummonMode('squad'); setSelectedPick(null); }}
              className="retro-btn-outline"
              style={{
                borderRadius: '999px',
                padding: '0.55rem 1.25rem',
                fontSize: '0.88rem',
                backgroundColor: summonMode === 'squad' ? 'var(--cobalt)' : 'var(--surface)',
                color: summonMode === 'squad' ? '#FFFFFF' : 'var(--text-primary)'
              }}
            >
              🛡️ Random Squad
            </button>
          </div>

          {/* Summon Outcome Card */}
          <div
            style={{
              minHeight: '200px',
              backgroundColor: selectedPick
                ? selectedPick.type === 'squad'
                  ? selectedPick.data.bgLight
                  : 'var(--surface-alt)'
                : 'var(--surface)',
              border: '3px dashed var(--border-ink)',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
              textAlign: 'center',
              marginBottom: '1.75rem',
              transition: 'all 0.2s ease'
            }}
          >
            {isSpinning ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                <Dices size={48} className="spin-icon" color="#2329D6" />
                <span style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                  Summoning from the Smurf Village...
                </span>
                {selectedPick && (
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--cobalt)' }}>
                    {selectedPick.type === 'student' ? selectedPick.data.name : selectedPick.data.name}
                  </span>
                )}
              </div>
            ) : selectedPick ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', animation: 'popIn 0.3s ease' }}>
                <span className="retro-pill-dark" style={{ fontSize: '0.75rem' }}>
                  ⭐ SMARTBOARD STYLUS IS YOURS!
                </span>

                {selectedPick.type === 'student' ? (
                  <>
                    <h3 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, color: 'var(--text-primary)' }}>
                      {selectedPick.data.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          backgroundColor: selectedPick.data.squadColor,
                          color: '#FFFFFF',
                          padding: '0.2rem 0.65rem',
                          borderRadius: '999px',
                          fontWeight: 800,
                          fontSize: '0.82rem'
                        }}
                      >
                        {selectedPick.data.squadName}
                      </span>
                      <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                        Role: {selectedPick.data.role}
                      </span>
                    </div>

                    {/* Quick-Reward Button directly in summoner */}
                    <button
                      type="button"
                      onClick={() => awardBerries(selectedPick.data.squadId, 1, `Smartboard Answer: ${selectedPick.data.name}`)}
                      className="retro-btn-primary"
                      style={{
                        backgroundColor: '#10B981',
                        borderRadius: '999px',
                        padding: '0.55rem 1.25rem',
                        fontSize: '0.86rem',
                        marginTop: '0.5rem'
                      }}
                    >
                      🫐 Award +1 Berry to {selectedPick.data.squadName}!
                    </button>
                  </>
                ) : (
                  <>
                    <h3 style={{ fontSize: '2.2rem', fontWeight: 900, margin: 0, color: 'var(--text-primary)' }}>
                      {selectedPick.data.name}
                    </h3>
                    <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-secondary)', margin: 0 }}>
                      Mascot: {selectedPick.data.mascot} • "{selectedPick.data.chant}"
                    </p>
                    <button
                      type="button"
                      onClick={() => awardBerries(selectedPick.data.id, 1, `Smartboard Challenge: ${selectedPick.data.name}`)}
                      className="retro-btn-primary"
                      style={{
                        backgroundColor: '#10B981',
                        borderRadius: '999px',
                        padding: '0.55rem 1.25rem',
                        fontSize: '0.86rem',
                        marginTop: '0.5rem'
                      }}
                    >
                      🫐 Award +1 Berry to {selectedPick.data.name}!
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <Dices size={44} color="var(--text-secondary)" />
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
                  Ready to spin! Tap the button below.
                </span>
              </div>
            )}
          </div>

          {/* Spin Trigger Button */}
          <div style={{ textAlign: 'center' }}>
            <button
              type="button"
              disabled={isSpinning}
              onClick={handleSummon}
              className="retro-btn-primary"
              style={{
                backgroundColor: isSpinning ? 'var(--text-secondary)' : '#2329D6',
                borderRadius: '999px',
                padding: '0.85rem 2.25rem',
                fontSize: '1.1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                cursor: isSpinning ? 'not-allowed' : 'pointer',
                boxShadow: '4px 4px 0px var(--shadow-ink)'
              }}
            >
              <Shuffle size={20} />
              <span>{isSpinning ? 'Spinning...' : 'SPIN TO SUMMON!'}</span>
            </button>
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 3: WEEKLY LANGUAGE QUESTS (ROADMAP)
         ========================================================= */}
      {activeTab === 'roadmap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div
            className="retro-window"
            style={{
              backgroundColor: isDark ? '#141724' : '#FFFFFF',
              border: '3px solid var(--border-ink)',
              borderRadius: '24px',
              padding: '1.75rem',
              boxShadow: '6px 6px 0px var(--shadow-ink)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <span className="retro-pill-dark" style={{ fontSize: '0.72rem' }}>
                  CAMBRIDGE PRIMARY ENGLISH STAGE 4
                </span>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 900, margin: '0.3rem 0 0 0', color: 'var(--text-primary)' }}>
                  Weekly Language Quests
                </h2>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Check off classroom objectives as your squads achieve them to feed the 20-berry defense meter!
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--surface-alt)', border: '2px solid var(--border-ink)', borderRadius: '16px', padding: '0.5rem 1rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-secondary)' }}>
                  Quests Completed: {completedQuests.length}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {languageQuests.map((q) => (
                <div
                  key={q.week}
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '2px solid var(--border-ink)',
                    borderRadius: '18px',
                    padding: '1.25rem',
                    boxShadow: '3px 3px 0px var(--shadow-ink)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                    <span
                      style={{
                        backgroundColor: 'var(--card-purple)',
                        border: '1.5px solid var(--border-ink)',
                        borderRadius: '999px',
                        padding: '0.15rem 0.65rem',
                        fontSize: '0.76rem',
                        fontWeight: 900,
                        color: 'var(--text-primary)'
                      }}
                    >
                      {q.week}
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                      {q.title}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 1rem 0', fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {q.desc}
                  </p>

                  {/* Checklist Items */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {q.items.map((item) => {
                      const isDone = completedQuests.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleQuest(item.id, item.points, item.text)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            backgroundColor: isDone
                              ? isDark
                                ? '#064E3B'
                                : '#D1FAE5'
                              : 'var(--surface-alt)',
                            border: isDone ? '1.5px solid #10B981' : '1.5px solid var(--border-ink)',
                            borderRadius: '12px',
                            padding: '0.65rem 0.95rem',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            {isDone ? (
                              <CheckSquare size={19} color="#10B981" />
                            ) : (
                              <Square size={19} color="var(--text-secondary)" />
                            )}
                            <span
                              style={{
                                fontSize: '0.88rem',
                                fontWeight: 700,
                                color: 'var(--text-primary)',
                                textDecoration: isDone ? 'line-through' : 'none',
                                opacity: isDone ? 0.85 : 1
                              }}
                            >
                              {item.text}
                            </span>
                          </div>

                          <span
                            style={{
                              fontSize: '0.74rem',
                              fontWeight: 900,
                              backgroundColor: isDone ? '#10B981' : 'var(--surface)',
                              color: isDone ? '#FFFFFF' : 'var(--cobalt)',
                              border: '1.5px solid var(--border-ink)',
                              padding: '0.15rem 0.55rem',
                              borderRadius: '999px',
                              flexShrink: 0
                            }}
                          >
                            +{item.points} Berries
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 4: THE ANCIENT VILLAGE CODE
         ========================================================= */}
      {activeTab === 'code' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {ancientCode.map((law, idx) => (
            <div
              key={idx}
              className="retro-window"
              style={{
                backgroundColor:
                  idx === 0
                    ? isDark
                      ? '#3D2A00'
                      : '#FEF3C7'
                    : idx === 1
                      ? isDark
                        ? '#064E3B'
                        : '#D1FAE5'
                      : isDark
                        ? '#1E1B4B'
                        : '#EEF2FF',
                border: '3px solid var(--border-ink)',
                borderRadius: '24px',
                padding: '1.75rem',
                boxShadow: '6px 6px 0px var(--shadow-ink)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span className="retro-pill-dark" style={{ fontSize: '0.78rem', padding: '0.2rem 0.65rem' }}>
                  {law.law}
                </span>
                <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                  {law.title}
                </span>
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--cobalt)' }}>
                {law.subtitle}
              </div>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.55, margin: 0 }}>
                {law.desc}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================
          TAB 5: BERRY CHRONICLE (LIVE ACTIVITY FEED)
         ========================================================= */}
      {activeTab === 'history' && (
        <div
          className="retro-window"
          style={{
            backgroundColor: isDark ? '#141724' : '#FFFFFF',
            border: '3px solid var(--border-ink)',
            borderRadius: '24px',
            padding: '1.75rem',
            boxShadow: '6px 6px 0px var(--shadow-ink)',
            maxWidth: '860px',
            margin: '0 auto'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, margin: 0, color: 'var(--text-primary)' }}>
                📜 Berry Chronicle Feed
              </h2>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Real-time log of points awarded during classroom sessions
              </p>
            </div>
            <span className="retro-pill-dark" style={{ fontSize: '0.7rem' }}>
              {history.length} ENTRIES
            </span>
          </div>

          {history.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
              No berries awarded yet this week! Tap the "+1" or "+2" buttons in the Squad Quarters to log points.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {history.map((h) => (
                <div
                  key={h.id}
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1.5px solid var(--border-ink)',
                    borderRadius: '12px',
                    padding: '0.75rem 1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1.1rem' }}>🫐</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        +{h.amount} Berries to {h.squadName}
                      </div>
                      <div style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {h.reason}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    {h.timestamp}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =========================================================
          TAB 6: MANAGE VILLAGE ROSTERS
         ========================================================= */}
      {activeTab === 'manage' && (
        <div
          className="retro-window"
          style={{
            backgroundColor: isDark ? '#141724' : '#FFFFFF',
            border: '3px solid var(--border-ink)',
            borderRadius: '24px',
            padding: '1.75rem',
            boxShadow: '6px 6px 0px var(--shadow-ink)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 900, margin: 0, color: 'var(--text-primary)' }}>
                Roster & Table Group Editor
              </h2>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Customize student names, reassign squads, or add new students. Saved locally in your browser.
              </p>
            </div>

            <button
              type="button"
              onClick={resetToDefaultRoster}
              className="retro-btn-outline"
              style={{ fontSize: '0.82rem', padding: '0.5rem 1rem', borderRadius: '999px' }}
            >
              Reset to Official Class Roster
            </button>
          </div>

          {/* Add Student Form */}
          <form
            onSubmit={handleAddStudentSubmit}
            style={{
              backgroundColor: 'var(--surface-alt)',
              border: '2px solid var(--border-ink)',
              borderRadius: '16px',
              padding: '1.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center'
            }}
          >
            <input
              type="text"
              placeholder="New Student Name..."
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
              style={{
                flex: '1 1 200px',
                padding: '0.6rem 0.85rem',
                border: '2px solid var(--border-ink)',
                borderRadius: '10px',
                fontSize: '0.88rem',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-primary)',
                fontWeight: 700
              }}
            />

            <select
              value={targetSquadId}
              onChange={(e) => setTargetSquadId(e.target.value)}
              style={{
                padding: '0.6rem 0.85rem',
                border: '2px solid var(--border-ink)',
                borderRadius: '10px',
                fontSize: '0.85rem',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-primary)',
                fontWeight: 700
              }}
            >
              {squads.map((sq) => (
                <option key={sq.id} value={sq.id}>
                  {sq.name}
                </option>
              ))}
            </select>

            <select
              value={newStudentRole}
              onChange={(e) => setNewStudentRole(e.target.value)}
              style={{
                padding: '0.6rem 0.85rem',
                border: '2px solid var(--border-ink)',
                borderRadius: '10px',
                fontSize: '0.85rem',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-primary)',
                fontWeight: 700
              }}
            >
              <option value="Grammar Scout">Grammar Scout</option>
              <option value="Punctuation Guard">Punctuation Guard</option>
              <option value="Story Scribe">Story Scribe</option>
              <option value="Logic Master">Logic Master</option>
              <option value="Idea Spark">Idea Spark</option>
              <option value="Focus Anchor">Focus Anchor</option>
              <option value="Energy Dynamo">Energy Dynamo</option>
            </select>

            <button
              type="submit"
              className="retro-btn-primary"
              style={{
                padding: '0.6rem 1.25rem',
                fontSize: '0.86rem',
                borderRadius: '10px',
                backgroundColor: '#2329D6'
              }}
            >
              <Plus size={16} /> Add to Squad
            </button>
          </form>

          {/* Squad Roster Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {squads.map((sq) => (
              <div
                key={sq.id}
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '2px solid var(--border-ink)',
                  borderRadius: '16px',
                  padding: '1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 900, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                    {sq.name} ({sq.members.length})
                  </span>
                  <span style={{ fontSize: '0.76rem', color: sq.accentColor, fontWeight: 900 }}>
                    {sq.mascot}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {sq.members.map((m) => (
                    <div
                      key={m.id}
                      style={{
                        backgroundColor: 'var(--surface-alt)',
                        border: '1px solid var(--border-ink)',
                        borderRadius: '8px',
                        padding: '0.35rem 0.65rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 800, fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                          {m.name}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginLeft: '0.4rem' }}>
                          ({m.role})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMember(sq.id, m.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#EF4444',
                          cursor: 'pointer',
                          padding: '0.2rem',
                          display: 'flex'
                        }}
                        title="Remove student"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 500,
            backgroundColor: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(3px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            className="retro-window"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '460px',
              width: '100%',
              backgroundColor: 'var(--surface)',
              border: '3px solid var(--border-ink)',
              borderRadius: '24px',
              padding: '1.75rem',
              boxShadow: '8px 8px 0px var(--shadow-ink)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔄</div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 900, margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>
              Reset Weekly Berries?
            </h3>
            <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              This will set all squad berries back to 0 for a fresh school week. Student rosters will NOT be deleted.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="retro-btn-outline"
                style={{ padding: '0.6rem 1.25rem', borderRadius: '999px', fontSize: '0.88rem' }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetWeeklyBerries();
                  setShowResetConfirm(false);
                }}
                className="retro-btn-primary"
                style={{
                  backgroundColor: '#EF4444',
                  padding: '0.6rem 1.25rem',
                  borderRadius: '999px',
                  fontSize: '0.88rem'
                }}
              >
                Yes, Reset Week
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
