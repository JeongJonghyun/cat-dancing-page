const DANCE_MODES = [
  { id: 'bounce', label: '🐾 통통', desc: '신나게 통통!' },
  { id: 'spin',   label: '🌀 빙글', desc: '빙글빙글~' },
  { id: 'wave',   label: '👋 흔들', desc: '흔들흔들~' },
  { id: 'crazy',  label: '🎉 신남', desc: '미친 듯이!' },
];

export default function AnimationControls({ isPlaying, danceMode, onToggle, onModeChange }) {
  return (
    <div className="controls">
      <button
        className={`btn-toggle ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="dance-modes" role="group" aria-label="댄스 모드 선택">
        {DANCE_MODES.map(({ id, label, desc }) => (
          <button
            key={id}
            className={`btn-mode ${danceMode === id ? 'active' : ''}`}
            onClick={() => onModeChange(id)}
            title={desc}
            aria-pressed={danceMode === id}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
