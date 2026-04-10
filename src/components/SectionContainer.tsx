import React from 'react';
import { View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

interface SectionContainerProps {
  children: React.ReactNode;
  onLayout: (event: LayoutChangeEvent) => void;
}

/**
 * Thin wrapper around each section that captures its layout position.
 * The onLayout callback is provided by useSectionLayouts.
 */
export const SectionContainer = React.memo(function SectionContainer({
  children,
  onLayout,
}: SectionContainerProps) {
  return <View onLayout={onLayout}>{children}</View>;
});
