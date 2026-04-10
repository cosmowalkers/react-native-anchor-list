# react-native-anchor-list

A React Native component for scroll-anchored list with synced menu navigation. Scroll the list and the menu highlights automatically; tap a menu item and the list scrolls to the corresponding section.

## Features

- Bidirectional sync between scroll position and menu highlight
- Supports horizontal (top) and vertical (left/right) menu layouts
- Fully customizable menu items and section headers via render props
- Imperative API via ref (`scrollToSection`, `scrollToTop`, `getActiveIndex`)
- Zero external dependencies — only `react` and `react-native` as peer deps
- Written in TypeScript with full type exports

## Installation

```sh
npm install react-native-anchor-list
# or
yarn add react-native-anchor-list
```

## Quick Start

```tsx
import { AnchorList, type AnchorSection } from 'react-native-anchor-list';

const sections: AnchorSection[] = [
  { key: 'recommend', title: 'Recommend', data: [{ id: '1', name: 'Item 1' }] },
  { key: 'nearby', title: 'Nearby', data: [{ id: '2', name: 'Item 2' }] },
  { key: 'joined', title: 'Joined', data: [{ id: '3', name: 'Item 3' }] },
];

export default function App() {
  return (
    <AnchorList
      sections={sections}
      renderItem={({ item }) => <Text>{item.name}</Text>}
      menuPosition="top"
    />
  );
}
```

## Data Structure

```typescript
interface AnchorSection<T = any> {
  key: string;        // Unique identifier
  title: string;      // Menu display text
  data: T[];          // Items in this section
  [key: string]: any; // Custom extension fields
}
```

## Props

### Data

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `sections` | `AnchorSection<T>[]` | Yes | Array of sections |

### List Rendering

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `renderItem` | `(info: RenderItemInfo<T>) => ReactElement` | Yes | Render function for each item |
| `renderSectionHeader` | `(info: RenderSectionHeaderInfo<T>) => ReactElement` | No | Custom section header |
| `keyExtractor` | `(item: T, index: number) => string` | No | Unique key for each item |
| `ListHeaderComponent` | `ReactElement \| null` | No | Header above all sections |
| `ListFooterComponent` | `ReactElement \| null` | No | Footer below all sections |
| `ListEmptyComponent` | `ReactElement \| null` | No | Shown when all sections are empty |
| `contentContainerStyle` | `StyleProp<ViewStyle>` | No | Style for scroll content |

### Menu

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `renderMenu` | `(info: RenderMenuItemInfo<T>) => ReactElement` | — | Custom menu item renderer |
| `menuPosition` | `'top' \| 'left' \| 'right'` | `'top'` | Menu position |
| `menuStyle` | `StyleProp<ViewStyle>` | — | Menu container style |
| `menuItemStyle` | `StyleProp<ViewStyle>` | — | Individual menu item style |
| `activeMenuStyle` | `StyleProp<ViewStyle>` | — | Active menu item style |
| `initialActiveIndex` | `number` | `0` | Initially active section |

### Behavior

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSectionChange` | `(index: number, section: AnchorSection<T>) => void` | — | Active section change callback |
| `scrollAnimationDuration` | `number` | `300` | Scroll animation duration (ms) |
| `stickyHeader` | `boolean` | `true` | Reserved for sticky header support |
| `anchorOffset` | `number` | `0` | Extra offset for anchor positioning |
| `scrollEventThrottle` | `number` | `16` | Scroll event throttle (ms) |

## Ref Methods

```tsx
const listRef = useRef<AnchorListRef>(null);

// Scroll to a section programmatically
listRef.current?.scrollToSection(2);

// Scroll to top
listRef.current?.scrollToTop();

// Get current active section index
const index = listRef.current?.getActiveIndex();
```

## Menu Layouts

### Horizontal Top Menu (default)

```tsx
<AnchorList
  sections={sections}
  renderItem={renderItem}
  menuPosition="top"
/>
```

### Vertical Side Menu

```tsx
<AnchorList
  sections={sections}
  renderItem={renderItem}
  menuPosition="left"
  menuStyle={{ width: 90, backgroundColor: '#f8f8f8' }}
/>
```

### Custom Menu Items

```tsx
<AnchorList
  sections={sections}
  renderItem={renderItem}
  renderMenu={({ item, isActive }) => (
    <Pressable style={[styles.tab, isActive && styles.activeTab]}>
      <Text>{item.title}</Text>
    </Pressable>
  )}
/>
```

## Advanced: Using Hooks Directly

For maximum flexibility, you can use the underlying hooks to build a fully custom layout:

```tsx
import {
  useAnchorScroll,
  useSectionLayouts,
  useMenuSync,
} from 'react-native-anchor-list';
```

- `useAnchorScroll` — Core bidirectional sync logic
- `useSectionLayouts` — Section layout measurement collection
- `useMenuSync` — Menu auto-centering on active item

## How It Works

1. Each section is wrapped in a `View` with `onLayout` to measure its `y` offset
2. On scroll, `onScroll` compares `scrollY` with section offsets to find the active section
3. When a menu item is tapped, `scrollTo` moves to the section's `y` offset with an `isClickScrolling` lock to prevent feedback loops
4. The menu FlatList auto-scrolls to center the active item

## Example App

```sh
yarn example ios
# or
yarn example android
```

## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository.

## License

MIT
