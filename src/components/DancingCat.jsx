import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const DANCE_CLASSES = {
  bounce: 'dance-bounce',
  spin:   'dance-spin',
  wave:   'dance-wave',
  crazy:  'dance-crazy',
};

export default function DancingCat({ isPlaying, danceMode }) {
  const animClass = isPlaying ? DANCE_CLASSES[danceMode] : '';

  return (
    <div className="cat-stage">
      <div className={`cat-wrapper ${animClass}`}>
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          draggable={false}
        />
      </div>
      {isPlaying && (
        <div className="music-notes" aria-hidden="true">
          <span className="note note-1">♪</span>
          <span className="note note-2">♫</span>
          <span className="note note-3">♩</span>
          <span className="note note-4">♬</span>
        </div>
      )}
    </div>
  );
}
