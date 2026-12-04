import { Component, lazy, ReactNode, Suspense, useEffect, useRef, useState } from 'react';

const scenes = {
  hero: lazy(() => import('./HeroScene')),
  btp: lazy(() => import('./BtpScene')),
};

/** Vrai si le navigateur sait faire du WebGL et que l'utilisateur accepte les animations. */
const canRender3D = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
};

/** Si la scène 3D plante, on garde simplement le fond en dégradé. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

interface Scene3DProps {
  scene: keyof typeof scenes;
  className?: string;
}

/**
 * Charge la scène 3D à la demande (le code three.js n'alourdit pas les autres pages)
 * et ne la monte que lorsqu'elle est visible à l'écran.
 */
const Scene3D = ({ scene, className = '' }: Scene3DProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [enabled] = useState(canRender3D);
  const SceneComponent = scenes[scene];

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '100px',
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {enabled && visible && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <SceneComponent />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
};

export default Scene3D;
