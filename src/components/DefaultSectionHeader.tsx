import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { AnchorSection } from '../types';

interface DefaultSectionHeaderProps {
  section: AnchorSection;
}

/**
 * Default section header rendered when renderSectionHeader is not provided.
 */
export const DefaultSectionHeader = React.memo(function DefaultSectionHeader({
  section,
}: DefaultSectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{section.title}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
});
