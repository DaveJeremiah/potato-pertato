import React, { useState, useMemo } from 'react';
import { PLAY_TRANSLATE_STORIES } from '../data/playTranslateData';
import { useVillage } from '../context/VillageContext';
import { useTheme } from '../context/ThemeContext';
import {
  Sparkles,
  BookOpen,
  Languages,
  Film,
  Hand,
  CheckCircle2,
  Eye,
  Volume2,
  ChevronRight,
  Award,
  RotateCcw
} from 'lucide-react';

export default function PlayTranslate() {
  const { isDark } = useTheme();
  const { addBerries } = useVillage();

  const [selectedStoryId, setSelectedStoryId] = useState(PLAY_TRANSLATE_STORIES[0].id);
  const [activeToken, setActiveToken] = useState(null);
  const [decodedIds, setDecodedIds] = useState({});
  const [filterType, setFilterType] = useState('all'); // 'all' | 'phrase' | 'vocab'
  const [plainEnglishMode, setPlainEnglishMode] = useState(false);
  const [showGestures, setShowGestures] = useState(true);
  const [claimedStories, setClaimedStories] = useState({});

  const story = useMemo(
    () => PLAY_TRANSLATE_STORIES.find((s) => s.id === selectedStoryId) || PLAY_TRANSLATE_STORIES[0],
    [selectedStoryId]
  );

  // Collect all interactive tokens in current story
  const allTokens = useMemo(() => {
    const list = [];
    story.paragraphs.forEach((para) => {
      para.forEach((seg) => {
        if (seg.type === 'phrase' || seg.type === 'vocab') {
          list.push(seg);
        }
      });
    });
    return list;
  }, [story]);

  const decodedCount = allTokens.filter((t) => decodedIds[t.id]).length;
  const allDecoded = allTokens.length > 0 && decodedCount === allTokens.length;
  const alreadyClaimed = !!claimedStories[story.id];

  const handleSelectStory = (id) => {
    setSelectedStoryId(id);
    setActiveToken(null);
    setPlainEnglishMode(false);
  };

  const handleTapToken = (token) => {
    setActiveToken(token);
    setDecodedIds((prev) => ({ ...prev, [token.id]: true }));
  };

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
  };

  const handleClaimBerry = () => {
    if (!alreadyClaimed) {
      addBerries(1, `Decoded all phrases in "${story.title}"!`);
      setClaimedStories((prev) => ({ ...prev, [story.id]: true }));
    }
  };

  const handleResetStory = () => {
    const next = { ...decodedIds };
    allTokens.forEach((t) => delete next[t.id]);
    setDecodedIds(next);
    setActiveToken(null);
  };

  return (
    <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0.5rem 0 2.5rem' }}>
      {/* TOP HEADER */}
      <div
        className="retro-card"
        style={{
          padding: '1.15rem 1.4rem',
          marginBottom: '1rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          background: isDark
            ? 'linear-gradient(135deg, #1E1B4B 0%, #0F172A 100%)'
            : 'linear-gradient(135deg, #FEF9C3 0%, #F3E8FF 100%)'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span
              style={{
                backgroundColor: '#2329D6',
                color: '#FFFFFF',
                border: '2px solid var(--border-ink)',
                borderRadius: '999px',
                padding: '0.15rem 0.65rem',
                fontSize: '0.72rem',
                fontWeight: 900,
                letterSpacing: '0.04em'
              }}
            >
              PLAY TRANSLATE STUDIO
            </span>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              Tap any highlighted phrase or word to decode it into 2026 English!
            </span>
          </div>
          <h1 style={{ margin: 0, fontSize: '1.65rem', fontWeight: 900, color: 'var(--text-primary)' }}>
            🗣️ Play Translate: Story &amp; Vocabulary Decoder
          </h1>
        </div>

        {/* Story Switcher Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {PLAY_TRANSLATE_STORIES.map((s) => {
            const active = s.id === story.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectStory(s.id)}
                style={{
                  padding: '0.5rem 0.9rem',
                  borderRadius: '14px',
                  border: '2.5px solid var(--border-ink)',
                  backgroundColor: active ? s.accentColor : 'var(--surface)',
                  color: active ? '#FFFFFF' : 'var(--text-primary)',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  boxShadow: active ? '3px 3px 0px var(--shadow-ink)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  transition: 'transform 0.12s ease'
                }}
              >
                <span>{s.emoji}</span>
                <span>{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 30-SECOND MOVIE TRAILER + 4 DOOR-KEY GESTURES */}
      <div
        className="retro-card"
        style={{
          padding: '1.1rem 1.35rem',
          marginBottom: '1.1rem',
          backgroundColor: isDark ? '#172554' : '#EFF6FF',
          borderLeft: `8px solid ${story.accentColor}`
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Film size={19} color={story.accentColor} />
            <span style={{ fontWeight: 900, fontSize: '0.92rem', color: isDark ? '#93C5FD' : story.accentColor, letterSpacing: '0.03em' }}>
              30-SECOND MOVIE TRAILER (READ BEFORE OPENING THE BOOK!)
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={() => handleSpeak(story.movieTrailer)}
              className="retro-btn-outline"
              style={{ padding: '0.28rem 0.7rem', fontSize: '0.78rem', borderRadius: '999px' }}
            >
              <Volume2 size={14} /> Listen
            </button>
            <button
              type="button"
              onClick={() => setShowGestures(!showGestures)}
              className="retro-btn-outline"
              style={{ padding: '0.28rem 0.7rem', fontSize: '0.78rem', borderRadius: '999px' }}
            >
              <Hand size={14} /> {showGestures ? 'Hide' : 'Show'} 4 Gesture Words
            </button>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: '1.08rem', lineHeight: 1.55, fontWeight: 700, color: 'var(--text-primary)' }}>
          “{story.movieTrailer}”
        </p>

        {showGestures && (
          <div
            style={{
              marginTop: '0.9rem',
              paddingTop: '0.8rem',
              borderTop: '2px dashed var(--border-ink)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '0.6rem'
            }}
          >
            {story.gestureWords.map((g) => (
              <div
                key={g.word}
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '2px solid var(--border-ink)',
                  borderRadius: '12px',
                  padding: '0.55rem 0.75rem'
                }}
              >
                <div style={{ fontWeight: 900, fontSize: '0.92rem', color: story.accentColor }}>
                  {g.word}
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                  {g.gesture}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                  {g.meaning}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MAIN SPLIT WORKSPACE: STORY CANVAS (LEFT) + DECODER SIDEBAR (RIGHT) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.55fr) minmax(320px, 1fr)',
          gap: '1.15rem',
          alignItems: 'start'
        }}
      >
        {/* LEFT: HIGHLIGHTED STORY EXTRACT */}
        <div className="retro-card" style={{ padding: '1.35rem 1.5rem' }}>
          {/* Toolbar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.65rem',
              paddingBottom: '0.9rem',
              marginBottom: '1rem',
              borderBottom: '2.5px solid var(--border-ink)'
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  color: story.accentColor,
                  textTransform: 'uppercase'
                }}
              >
                {story.weekTag}
              </span>
              <h2 style={{ margin: '0.1rem 0 0', fontSize: '1.32rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                {story.emoji} {story.title}
              </h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                {story.subtitle}
              </div>
            </div>

            {/* Filter & Plain-English Toggle */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
              {[
                { key: 'all', label: 'All Highlights' },
                { key: 'phrase', label: '🟡 Tricky Phrases' },
                { key: 'vocab', label: '🟣 Hard Vocab' }
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilterType(f.key)}
                  style={{
                    padding: '0.32rem 0.68rem',
                    borderRadius: '999px',
                    border: '2px solid var(--border-ink)',
                    backgroundColor: filterType === f.key ? 'var(--cobalt)' : 'var(--surface-alt)',
                    color: filterType === f.key ? '#FFFFFF' : 'var(--text-primary)',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {f.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setPlainEnglishMode(!plainEnglishMode)}
                style={{
                  padding: '0.35rem 0.8rem',
                  borderRadius: '999px',
                  border: '2px solid var(--border-ink)',
                  backgroundColor: plainEnglishMode ? '#16A34A' : 'var(--card-yellow)',
                  color: plainEnglishMode ? '#FFFFFF' : '#111827',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <Eye size={14} />
                {plainEnglishMode ? 'Showing 2026 English' : '2026 English Peek'}
              </button>
            </div>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '14px', height: '14px', borderRadius: '4px', backgroundColor: isDark ? '#854D0E' : '#FEF08A', border: '1.5px solid var(--border-ink)' }} />
              Tricky Phrase / Old Sentence (Tap to translate!)
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: '14px', height: '14px', borderRadius: '4px', backgroundColor: isDark ? '#581C87' : '#E9D5FF', border: '1.5px solid var(--border-ink)' }} />
              Hard Vocabulary (Tap for meaning + action!)
            </span>
          </div>

          {/* Story Paragraphs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            {story.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                style={{
                  margin: 0,
                  fontSize: '1.22rem',
                  lineHeight: 1.9,
                  color: 'var(--text-primary)',
                  fontWeight: 500
                }}
              >
                {para.map((seg, sIdx) => {
                  if (seg.type === 'text') {
                    return <span key={sIdx}>{seg.text}</span>;
                  }

                  const isVisibleHighlight = filterType === 'all' || filterType === seg.type;
                  if (!isVisibleHighlight) {
                    return <span key={sIdx}>{seg.text}</span>;
                  }

                  const isSelected = activeToken?.id === seg.id;
                  const isDecoded = !!decodedIds[seg.id];
                  const isPhrase = seg.type === 'phrase';

                  const bg = isSelected
                    ? '#2329D6'
                    : isPhrase
                      ? isDark
                        ? '#713F12'
                        : '#FEF08A'
                      : isDark
                        ? '#581C87'
                        : '#E9D5FF';

                  const fg = isSelected
                    ? '#FFFFFF'
                    : isDark
                      ? '#F8FAFC'
                      : '#111827';

                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => handleTapToken(seg)}
                      style={{
                        display: 'inline',
                        backgroundColor: bg,
                        color: fg,
                        border: isSelected
                          ? '2.5px solid var(--border-ink)'
                          : `2px solid ${isPhrase ? '#CA8A04' : '#9333EA'}`,
                        borderRadius: '10px',
                        padding: '0.12rem 0.48rem',
                        margin: '0 0.12rem',
                        fontSize: 'inherit',
                        fontFamily: 'inherit',
                        fontWeight: 800,
                        cursor: 'pointer',
                        boxShadow: isSelected ? '3px 3px 0px var(--shadow-ink)' : 'none',
                        transition: 'all 0.12s ease',
                        textAlign: 'left'
                      }}
                      title="Tap to decode in sidebar!"
                    >
                      {plainEnglishMode ? (
                        <>
                          <span>✨ {seg.modern}</span>
                        </>
                      ) : (
                        <>
                          <span>{seg.text}</span>
                          {isDecoded && (
                            <span style={{ marginLeft: '0.3rem', fontSize: '0.82rem', opacity: 0.85 }}>✓</span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </p>
            ))}
          </div>

          {/* Progress Bar Footer */}
          <div
            style={{
              marginTop: '1.4rem',
              paddingTop: '1rem',
              borderTop: '2px dashed var(--border-ink)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flex: 1, minWidth: '220px' }}>
              <span style={{ fontWeight: 900, fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                Decoded: {decodedCount} / {allTokens.length}
              </span>
              <div
                style={{
                  flex: 1,
                  height: '14px',
                  backgroundColor: 'var(--surface-alt)',
                  border: '2px solid var(--border-ink)',
                  borderRadius: '999px',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    width: `${allTokens.length ? Math.round((decodedCount / allTokens.length) * 100) : 0}%`,
                    height: '100%',
                    backgroundColor: '#16A34A',
                    transition: 'width 0.25s ease'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {allDecoded && (
                <button
                  type="button"
                  onClick={handleClaimBerry}
                  disabled={alreadyClaimed}
                  className="retro-btn-primary"
                  style={{
                    backgroundColor: alreadyClaimed ? '#16A34A' : '#7B3F9E',
                    borderRadius: '999px',
                    padding: '0.45rem 1rem',
                    fontSize: '0.84rem'
                  }}
                >
                  <Award size={16} />
                  {alreadyClaimed ? 'Berry Claimed! 🫐' : 'Claim +1 Smurf Berry 🫐'}
                </button>
              )}
              <button
                type="button"
                onClick={handleResetStory}
                className="retro-btn-outline"
                style={{ borderRadius: '999px', padding: '0.42rem 0.85rem', fontSize: '0.8rem' }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: INTERACTIVE TRANSLATION & VOCAB SIDEBAR */}
        <aside
          className="retro-card"
          style={{
            padding: '1.25rem',
            position: 'sticky',
            top: '5.5rem',
            backgroundColor: isDark ? '#0F172A' : '#FFFFFF'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
            <Languages size={20} color="var(--cobalt)" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: 'var(--text-primary)' }}>
              2026 Translation Sidebar
            </h3>
          </div>

          {!activeToken ? (
            <div
              style={{
                backgroundColor: isDark ? '#1E293B' : '#F8FAFC',
                border: '2px dashed var(--border-ink)',
                borderRadius: '16px',
                padding: '1.3rem 1rem',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '2.2rem', marginBottom: '0.4rem' }}>👆</div>
              <div style={{ fontWeight: 900, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Tap any highlighted phrase or word!
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Click a <strong>yellow phrase</strong> to see its 2026 Kid-English translation, or click a{' '}
                <strong>purple word</strong> to unlock its meaning and classroom action!
              </p>

              {/* Quick clickable list of all phrases in this story */}
              <div style={{ marginTop: '1rem', textAlign: 'left' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
                  OR PICK ONE TO DECODE:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {allTokens.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleTapToken(t)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        padding: '0.45rem 0.7rem',
                        borderRadius: '10px',
                        border: '1.8px solid var(--border-ink)',
                        backgroundColor: 'var(--surface)',
                        color: 'var(--text-primary)',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <span>
                        {t.type === 'phrase' ? '🟡' : '🟣'} {t.text}
                      </span>
                      <ChevronRight size={15} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {/* Type Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    backgroundColor: activeToken.type === 'phrase' ? '#FEF08A' : '#E9D5FF',
                    color: '#111827',
                    border: '2px solid var(--border-ink)',
                    borderRadius: '999px',
                    padding: '0.2rem 0.7rem',
                    fontSize: '0.74rem',
                    fontWeight: 900
                  }}
                >
                  {activeToken.type === 'phrase' ? '🟡 TRICKY BOOK PHRASE' : '🟣 HARD VOCABULARY'}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.78rem', fontWeight: 800, color: '#16A34A' }}>
                  <CheckCircle2 size={15} /> Decoded!
                </span>
              </div>

              {/* Original Book Phrase */}
              <div
                style={{
                  backgroundColor: isDark ? '#1E293B' : '#F8FAFC',
                  border: '2px solid var(--border-ink)',
                  borderRadius: '14px',
                  padding: '0.8rem 0.95rem'
                }}
              >
                <div style={{ fontSize: '0.7rem', fontWeight: 900, color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>
                  📖 IN THE BOOK:
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, color: 'var(--text-primary)', fontStyle: 'italic' }}>
                  “{activeToken.text}”
                </div>
              </div>

              {/* 2026 Kid-English Translation */}
              <div
                style={{
                  backgroundColor: isDark ? '#064E3B' : '#DCFCE7',
                  border: '2.5px solid var(--border-ink)',
                  borderRadius: '16px',
                  padding: '0.95rem 1rem',
                  boxShadow: '4px 4px 0px var(--shadow-ink)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 900, color: isDark ? '#86EFAC' : '#166534' }}>
                    🚀 2026 KID-ENGLISH TRANSLATION:
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSpeak(activeToken.modern)}
                    style={{
                      border: '1.5px solid var(--border-ink)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text-primary)',
                      borderRadius: '999px',
                      padding: '0.15rem 0.5rem',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Volume2 size={12} /> Say it
                  </button>
                </div>
                <div style={{ fontSize: '1.18rem', fontWeight: 900, color: isDark ? '#FFFFFF' : '#14532D', lineHeight: 1.4 }}>
                  “{activeToken.modern}”
                </div>
              </div>

              {/* Classroom Gesture / Action */}
              <div
                style={{
                  backgroundColor: isDark ? '#3B0764' : '#FAF5FF',
                  border: '2px solid var(--border-ink)',
                  borderRadius: '14px',
                  padding: '0.75rem 0.9rem'
                }}
              >
                <div style={{ fontSize: '0.7rem', fontWeight: 900, color: isDark ? '#D8B4FE' : '#7E22CE', marginBottom: '0.2rem' }}>
                  🎭 ACT IT OUT IN CLASS:
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {activeToken.gesture}
                </div>
              </div>

              {/* Why it's tricky + Example */}
              <div
                style={{
                  backgroundColor: isDark ? '#1E293B' : '#FFFBEB',
                  border: '2px solid var(--border-ink)',
                  borderRadius: '14px',
                  padding: '0.75rem 0.9rem',
                  fontSize: '0.84rem',
                  lineHeight: 1.5,
                  color: 'var(--text-primary)'
                }}
              >
                <div style={{ marginBottom: '0.35rem' }}>
                  <strong>💡 Detective Clue:</strong> {activeToken.whyHard}
                </div>
                <div>
                  <strong>✏️ Context Example:</strong> {activeToken.example}
                </div>
              </div>

              {/* Next Clue Button */}
              <button
                type="button"
                onClick={() => {
                  const idx = allTokens.findIndex((t) => t.id === activeToken.id);
                  const next = allTokens[(idx + 1) % allTokens.length];
                  handleTapToken(next);
                }}
                className="retro-btn-primary"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  borderRadius: '14px',
                  padding: '0.6rem',
                  fontSize: '0.88rem',
                  backgroundColor: '#2329D6'
                }}
              >
                <Sparkles size={16} /> Next Highlighted Clue
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
