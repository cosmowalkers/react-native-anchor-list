import { useState, useRef, useCallback, useMemo } from 'react';
import type { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import type { AnchorSection, AnchorListRef, SectionLayout } from '../types';
import { findActiveSection } from '../utils';
import {
  DEFAULT_SCROLL_ANIMATION_DURATION,
  DEFAULT_INITIAL_ACTIVE_INDEX,
  DEFAULT_ANCHOR_OFFSET,
} from '../constants';

interface ScrollHandle {
  scrollTo: (options: { y: number; animated?: boolean }) => void;
}

interface UseAnchorScrollOptions<T> {
  sections: AnchorSection<T>[];
  getLayouts: () => SectionLayout[];
  anchorOffset?: number;
  scrollAnimationDuration?: number;
  initialActiveIndex?: number;
  onSectionChange?: (index: number, section: AnchorSection<T>) => void;
}

/**
 * Core hook that manages bidirectional sync between scroll position and active menu index.
 *
 * - Scroll -> Menu: onScroll calculates which section is at the anchor line
 * - Menu -> Scroll: scrollToSection programmatically scrolls and locks updates
 */
export function useAnchorScroll<T>({
  sections,
  getLayouts,
  anchorOffset = DEFAULT_ANCHOR_OFFSET,
  scrollAnimationDuration = DEFAULT_SCROLL_ANIMATION_DURATION,
  initialActiveIndex = DEFAULT_INITIAL_ACTIVE_INDEX,
  onSectionChange,
}: UseAnchorScrollOptions<T>) {
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);
  const scrollHandleRef = useRef<ScrollHandle | null>(null);
  const isClickScrolling = useRef(false);
  const prevIndexRef = useRef(initialActiveIndex);
  const clickScrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Capture ref callback — works with any component that exposes scrollTo */
  const setScrollRef = useCallback((node: any) => {
    if (node && typeof node.scrollTo === 'function') {
      scrollHandleRef.current = node as ScrollHandle;
    } else {
      scrollHandleRef.current = null;
    }
  }, []);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (isClickScrolling.current) return;

      const scrollY = event.nativeEvent.contentOffset.y + anchorOffset;
      const layouts = getLayouts();
      const newIndex = findActiveSection(scrollY, layouts);

      if (newIndex !== prevIndexRef.current) {
        prevIndexRef.current = newIndex;
        setActiveIndex(newIndex);
        const section = sections[newIndex];
        if (section) {
          onSectionChange?.(newIndex, section);
        }
      }
    },
    [anchorOffset, getLayouts, sections, onSectionChange]
  );

  const scrollToSection = useCallback(
    (index: number, animated = true) => {
      if (index < 0 || index >= sections.length) return;

      const layouts = getLayouts();
      const layout = layouts[index];
      if (!layout) return;

      isClickScrolling.current = true;

      if (clickScrollTimer.current) {
        clearTimeout(clickScrollTimer.current);
      }

      setActiveIndex(index);
      prevIndexRef.current = index;
      const section = sections[index];
      if (section) {
        onSectionChange?.(index, section);
      }

      const targetY = Math.max(0, layout.y - anchorOffset);
      scrollHandleRef.current?.scrollTo({ y: targetY, animated });

      const duration = animated ? scrollAnimationDuration : 0;
      clickScrollTimer.current = setTimeout(() => {
        isClickScrolling.current = false;
        clickScrollTimer.current = null;
      }, duration + 50);
    },
    [sections, getLayouts, anchorOffset, scrollAnimationDuration, onSectionChange]
  );

  const scrollToTop = useCallback(
    (animated = true) => {
      scrollHandleRef.current?.scrollTo({ y: 0, animated });
    },
    []
  );

  const getActiveIndex = useCallback(() => prevIndexRef.current, []);

  const refHandle: AnchorListRef = useMemo(
    () => ({
      scrollToSection,
      scrollToTop,
      getActiveIndex,
    }),
    [scrollToSection, scrollToTop, getActiveIndex]
  );

  return {
    activeIndex,
    setScrollRef,
    handleScroll,
    scrollToSection,
    refHandle,
  };
}
