import type { ReactElement } from 'react';
import type { StyleProp, ViewStyle, ScrollViewProps } from 'react-native';

/**
 * A section of data for the anchor list.
 */
export interface AnchorSection<T = any> {
  /** Unique identifier for the section */
  key: string;
  /** Display title (used in default menu item rendering) */
  title: string;
  /** Array of data items in this section */
  data: T[];
  /** Allow custom extension fields */
  [extraKey: string]: any;
}

/**
 * Info passed to renderItem callback.
 */
export interface RenderItemInfo<T = any> {
  item: T;
  index: number;
  section: AnchorSection<T>;
}

/**
 * Info passed to renderSectionHeader callback.
 */
export interface RenderSectionHeaderInfo<T = any> {
  section: AnchorSection<T>;
  index: number;
}

/**
 * Info passed to renderMenu callback.
 */
export interface RenderMenuItemInfo<T = any> {
  item: AnchorSection<T>;
  index: number;
  isActive: boolean;
}

/**
 * Menu layout position relative to the list.
 */
export type MenuPosition = 'top' | 'left' | 'right';

/**
 * Ref handle exposed by AnchorList.
 */
export interface AnchorListRef {
  /** Programmatically scroll to a section by index */
  scrollToSection: (index: number, animated?: boolean) => void;
  /** Scroll to the top of the list */
  scrollToTop: (animated?: boolean) => void;
  /** Get the currently active section index */
  getActiveIndex: () => number;
}

/**
 * Props for the AnchorList component.
 */
export interface AnchorListProps<T = any>
  extends Omit<ScrollViewProps, 'onScroll' | 'ref'> {
  // === Data ===
  /** Array of sections, each with a key, title, and data array */
  sections: AnchorSection<T>[];

  // === List Rendering ===
  /** Render function for each data item */
  renderItem: (info: RenderItemInfo<T>) => ReactElement;
  /** Render function for section headers. If omitted, a default header is used */
  renderSectionHeader?: (info: RenderSectionHeaderInfo<T>) => ReactElement;
  /** Extract a unique key for each data item */
  keyExtractor?: (item: T, index: number) => string;
  /** Component rendered at the top of the list (before first section) */
  ListHeaderComponent?: ReactElement | null;
  /** Component rendered at the bottom of the list (after last section) */
  ListFooterComponent?: ReactElement | null;
  /** Component rendered when all sections are empty */
  ListEmptyComponent?: ReactElement | null;

  // === Menu ===
  /** Custom render function for menu items */
  renderMenu?: (info: RenderMenuItemInfo<T>) => ReactElement;
  /** Position of the menu relative to the list. Default: 'top' */
  menuPosition?: MenuPosition;
  /** Style for the menu container */
  menuStyle?: StyleProp<ViewStyle>;
  /** Style for individual menu items */
  menuItemStyle?: StyleProp<ViewStyle>;
  /** Style applied to the active menu item */
  activeMenuStyle?: StyleProp<ViewStyle>;
  /** Initial active section index. Default: 0 */
  initialActiveIndex?: number;

  // === Behavior ===
  /** Callback fired when the active section changes */
  onSectionChange?: (index: number, section: AnchorSection<T>) => void;
  /** Duration of scroll animation in ms. Default: 300 */
  scrollAnimationDuration?: number;
  /** Whether section headers stick to the top. Default: true */
  stickyHeader?: boolean;
  /** Extra offset for anchor positioning (e.g. to account for a fixed header). Default: 0 */
  anchorOffset?: number;
  /** Throttle interval for scroll events in ms. Default: 16 */
  scrollEventThrottle?: number;
}

/**
 * Internal layout info for a section.
 */
export interface SectionLayout {
  key: string;
  y: number;
  height: number;
}
