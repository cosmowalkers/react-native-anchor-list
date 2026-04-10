import React from 'react';
import { Text, StyleSheet, Pressable } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

interface MenuItemProps {
  title: string;
  isActive: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  activeStyle?: StyleProp<ViewStyle>;
}

/**
 * Default menu item rendered when renderMenu is not provided.
 */
export const MenuItem = React.memo(function MenuItem({
  title,
  isActive,
  onPress,
  style,
  activeStyle,
}: MenuItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.item, style, isActive && styles.activeItem, isActive && activeStyle]}
    >
      <Text style={[styles.text, isActive && styles.activeText]}>
        {title}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeItem: {
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
  },
  text: {
    fontSize: 14,
    color: '#666',
  },
  activeText: {
    color: '#007AFF',
    fontWeight: '600',
  },
});
