import { useEffect } from 'react';
import { THEME_COLOR_KEYS } from '@tacam/shared';
import { useHud } from './state/store';
import { useActiveScene } from './state/hooks';
import { Layout } from './components/Layout';
import { SceneOverlay } from './scenes/Scenes';

/** Applies the theme from the control panel as CSS custom properties. */
function useTheme() {
  const theme = useHud((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement.style;
    for (const key of THEME_COLOR_KEYS) root.setProperty(`--color-${key}`, theme.colors[key]);
    root.setProperty('--radius', `${theme.borderRadius}px`);
    root.setProperty('--hud-font', theme.fontFamily);
  }, [theme]);
}

/** The HUD is designed for 1920×1080; on other sizes the whole layout is scaled to fit (--hud-scale). */
function useScale() {
  useEffect(() => {
    const update = () =>
      document.documentElement.style.setProperty(
        '--hud-scale',
        String(Math.min(window.innerWidth / 1920, window.innerHeight / 1080) || 1)
      );
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
}

export function App() {
  useTheme();
  useScale();
  const scene = useActiveScene();
  return (
    <>
      <div className={`hud ${scene === 'live' ? '' : 'is-scene-active'}`}>
        <Layout />
      </div>
      <SceneOverlay />
    </>
  );
}
