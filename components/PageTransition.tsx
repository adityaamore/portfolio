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

const EXIT_MS = 380;
const ENTER_SETTLE_MS = 700;

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() ?? '/';
  const [phase, setPhase] = useState<'idle' | 'hidden' | 'revealing'>('idle');
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const revealRaf1Ref = useRef<number | null>(null);
  const revealRaf2Ref = useRef<number | null>(null);
  const popstateTargetRef = useRef<string | null>(null);
  const lastPathRef = useRef<string>(pathname);

  const clearTimers = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (revealRaf1Ref.current !== null) {
      window.cancelAnimationFrame(revealRaf1Ref.current);
      revealRaf1Ref.current = null;
    }
    if (revealRaf2Ref.current !== null) {
      window.cancelAnimationFrame(revealRaf2Ref.current);
      revealRaf2Ref.current = null;
    }
  }, []);

  useEffect(() => {
    function onPopState() {
      popstateTargetRef.current = window.location.pathname;
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;

    clearTimers();

    if (popstateTargetRef.current === pathname) {
      popstateTargetRef.current = null;
    } else if (!window.location.hash && window.scrollY !== 0) {
      window.scrollTo({ left: window.scrollX, top: 0, behavior: 'instant' });
    }

    revealRaf1Ref.current = window.requestAnimationFrame(() => {
      revealRaf1Ref.current = null;
      revealRaf2Ref.current = window.requestAnimationFrame(() => {
        revealRaf2Ref.current = null;
        setPendingPath(null);
        setPhase('revealing');
        settleTimerRef.current = window.setTimeout(() => {
          settleTimerRef.current = null;
          setPhase('idle');
        }, ENTER_SETTLE_MS);
      });
    });
  }, [pathname, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  const navigate = useCallback(
    (href: string) => {
      const normalizedTarget = href.split('#')[0].replace(/\/+$/, '') || '/';
      const normalizedCurrent = pathname.replace(/\/+$/, '') || '/';

      if (normalizedTarget === normalizedCurrent) {
        if (href.includes('#')) {
          router.push(href);
        }
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        router.push(href);
        return;
      }

      clearTimers();
      setPendingPath(normalizedTarget);
      setPhase('hidden');

      exitTimerRef.current = window.setTimeout(() => {
        exitTimerRef.current = null;
        router.push(href);
      }, EXIT_MS);
    },
    [pathname, router, clearTimers],
  );

  const activePath = pendingPath ?? pathname;

  return (
    <TransitionContext.Provider value={{ activePath, phase, navigate }}>
      {children}
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}
