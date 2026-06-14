import './styles/global.css';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, toggleAnimation, danceMode, changeDanceMode } = useAnimation();

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} danceMode={danceMode} />
      <AnimationControls
        isPlaying={isPlaying}
        danceMode={danceMode}
        onToggle={toggleAnimation}
        onModeChange={changeDanceMode}
      />
    </Layout>
  );
}
