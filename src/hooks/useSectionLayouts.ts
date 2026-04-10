import { useRef, useCallback } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import type { SectionLayout, AnchorSection } from '../types';

/**
 * Manages the collection of layout measurements for each section.
 *
 * Each section wrapper calls its onLayout handler, which records
 * the { y, height } for that section index. The data is stored in
 * a ref to avoid triggering re-renders on every layout event.
 */
export function useSectionLayouts(sections: AnchorSection[]) {
  const layoutsRef = useRef<SectionLayout[]>([]);

  /**
   * Factory that returns an onLayout handler for a given section index.
   * Memoized per call-site via the index closure — the parent should
   * call this once per section during render.
   */
  const createLayoutHandler = useCallback(
    (index: number) => (event: LayoutChangeEvent) => {
      const { y, height } = event.nativeEvent.layout;
      const section = sections[index];
      if (!section) return;

      // Ensure the array is long enough
      while (layoutsRef.current.length < sections.length) {
        layoutsRef.current.push({ key: '', y: 0, height: 0 });
      }

      layoutsRef.current[index] = {
        key: section.key,
        y,
        height,
      };
    },
    [sections]
  );

  const getLayouts = useCallback(() => layoutsRef.current, []);

  return { createLayoutHandler, getLayouts };
}
