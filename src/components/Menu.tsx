import React, { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { AnchorSection, RenderMenuItemInfo, MenuPosition } from '../types';
import { useMenuSync } from '../hooks/useMenuSync';
import { MenuItem } from './MenuItem';

interface MenuProps<T> {
  sections: AnchorSection<T>[];
  activeIndex: number;
  menuPosition: MenuPosition;
  onItemPress: (index: number) => void;
  renderMenu?: (info: RenderMenuItemInfo<T>) => React.ReactElement;
  menuStyle?: StyleProp<ViewStyle>;
  menuItemStyle?: StyleProp<ViewStyle>;
  activeMenuStyle?: StyleProp<ViewStyle>;
}

/**
 * The navigation menu that syncs with the scroll position.
 * Supports horizontal (top) and vertical (left/right) layouts.
 */
function MenuComponent<T>({
  sections,
  activeIndex,
  menuPosition,
  onItemPress,
  renderMenu,
  menuStyle,
  menuItemStyle,
  activeMenuStyle,
}: MenuProps<T>) {
  const { menuRef, isHorizontal } = useMenuSync({ activeIndex, menuPosition });

  const renderItem = useCallback(
    ({ item, index }: { item: AnchorSection<T>; index: number }) => {
      const isActive = index === activeIndex;

      if (renderMenu) {
        return renderMenu({ item, index, isActive });
      }

      return (
        <MenuItem
          title={item.title}
          isActive={isActive}
          onPress={() => onItemPress(index)}
          style={menuItemStyle}
          activeStyle={activeMenuStyle}
        />
      );
    },
    [activeIndex, renderMenu, onItemPress, menuItemStyle, activeMenuStyle]
  );

  const keyExtractor = useCallback(
    (item: AnchorSection<T>) => item.key,
    []
  );

  return (
    <FlatList
      ref={menuRef}
      data={sections}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      horizontal={isHorizontal}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      style={[
        isHorizontal ? styles.horizontalMenu : styles.verticalMenu,
        menuStyle,
      ]}
      getItemLayout={(_data, index) => ({
        length: isHorizontal ? 80 : 44,
        offset: (isHorizontal ? 80 : 44) * index,
        index,
      })}
    />
  );
}

export const Menu = React.memo(MenuComponent) as typeof MenuComponent;

const styles = StyleSheet.create({
  horizontalMenu: {
    flexGrow: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  verticalMenu: {
    flexGrow: 0,
    width: 80,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: '#e0e0e0',
  },
});
