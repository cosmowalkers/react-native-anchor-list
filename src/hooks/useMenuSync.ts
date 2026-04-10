import { useRef, useEffect, useCallback } from 'react';
import type { FlatList } from 'react-native';
import type { MenuPosition } from '../types';

interface UseMenuSyncOptions {
  activeIndex: number;
  menuPosition: MenuPosition;
}

/**
 * Keeps the menu FlatList scrolled so the active item stays centered.
 */
export function useMenuSync({ activeIndex, menuPosition }: UseMenuSyncOptions) {
  const menuRef = useRef<FlatList>(null);

  const scrollMenuToCenter = useCallback(
    (index: number) => {
      try {
        menuRef.current?.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0.5, // center the active item
        });
      } catch {
        // scrollToIndex can throw if layout hasn't been computed yet.
        // Fall back to scrollToOffset(0) to avoid a crash.
        menuRef.current?.scrollToOffset({ offset: 0, animated: false });
      }
    },
    []
  );

  useEffect(() => {
    scrollMenuToCenter(activeIndex);
  }, [activeIndex, scrollMenuToCenter]);

  const isHorizontal = menuPosition === 'top';

  return { menuRef, isHorizontal };
}
