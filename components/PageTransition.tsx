'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';

type TransitionContextValue = {
  activePath: string;
  phase: 'idle' | 'hidden' | 'revealing';
  navigate: (href: string) => void;
};

const TransitionContext = createContext<TransitionContextValue>({
  activePath: '/',
  phase: 'idle',
  navigate: () => {},
});

const EXIT_MS = 320;
const STUCK_GUARD_MS = 1200;
const ENTER_SETTLE_MS = 640;

function normalizePath(raw: string): string {
  const pathOnly = raw.split('#')[0].split('?')[0];
  return pathOnly.replace(/\/+$/, '') || '/';
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() ?? '/';
  const normalizedPathname = normalizePath(pathname);

  const [phase, setPhase] = useState<'idle' | 'hidden' | 'revealing'>('idle');
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  const exitTimerRef = useRef<number | null>(null);
  const guardTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const revealRafRef = useRef<number | null>(null);
  const popstateTargetRef = useRef<string | null>(null);
  const lastPathRef = useRef<string>(normalizedPathname);

  const clearTimers = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (guardTimerRef.current !== null) {
      window.clearTimeout(guardTimerRef.current);
      guardTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (revealRafRef.current !== null) {
      window.cancelAnimationFrame(revealRafRef.current);
      revealRafRef.current = null;
    }
  }, []);

  const recoverIdle = useCallback(() => {
    clearTimers();
    setPendingPath(null);
    setPhase('idle');
  }, [clearTimers]);

  useEffect(() => {
    function onPopState() {
      popstateTargetRef.current = normalizePath(window.location.pathname);
      clearTimers();
      setPendingPath(null);
      setPhase('idle');
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'visible') {
        setPendingPath(null);
        setPhase((prev) => (prev === 'hidden' ? 'idle' : prev));
      }
    }

    window.addEventListener('popstate', onPopState);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [clearTimers]);

  useEffect(() => {
    if (lastPathRef.current === normalizedPathname) return;
    lastPathRef.current = normalizedPathname;

    clearTimers();

    if (popstateTargetRef.current === normalizedPathname) {
      popstateTargetRef.current = null;
    } else if (!window.location.hash && window.scrollY !== 0) {
      window.scrollTo({ left: window.scrollX, top: 0, behavior: 'instant' });
    }

    revealRafRef.current = window.requestAnimationFrame(() => {
      revealRafRef.current = null;
      setPendingPath(null);
      setPhase('revealing');
      settleTimerRef.current = window.setTimeout(() => {
        settleTimerRef.current = null;
        setPhase('idle');
      }, ENTER_SETTLE_MS);
    });
  }, [normalizedPathname, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  const navigate = useCallback(
    (href: string) => {
      const normalizedTarget = normalizePath(href);

      if (normalizedTarget === normalizedPathname) {
        recoverIdle();
        if (href.includes('#')) {
          router.push(href);
        }
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        recoverIdle();
        router.push(href);
        return;
      }

      clearTimers();
      setPendingPath(normalizedTarget);
      setPhase('hidden');

      exitTimerRef.current = window.setTimeout(() => {
        exitTimerRef.current = null;
        router.push(href);

        // Safety net: never leave the page stuck hidden if navigation stalls.
        guardTimerRef.current = window.setTimeout(() => {
          guardTimerRef.current = null;
          setPendingPath(null);
          setPhase('idle');
        }, STUCK_GUARD_MS);
      }, EXIT_MS);
    },
    [normalizedPathname, router, clearTimers, recoverIdle],
  );

  const activePath = pendingPath ?? normalizedPathname;

  return (
    <TransitionContext.Provider value={{ activePath, phase, navigate }}>
      {children}
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}
