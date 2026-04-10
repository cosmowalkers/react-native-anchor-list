import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
} from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import type { AnchorListProps, AnchorListRef } from './types';
import {
  DEFAULT_MENU_POSITION,
  DEFAULT_SCROLL_EVENT_THROTTLE,
  DEFAULT_STICKY_HEADER,
  DEFAULT_SCROLL_ANIMATION_DURATION,
  DEFAULT_INITIAL_ACTIVE_INDEX,
  DEFAULT_ANCHOR_OFFSET,
} from './constants';
import { useAnchorScroll } from './hooks/useAnchorScroll';
import { useSectionLayouts } from './hooks/useSectionLayouts';
import { Menu } from './components/Menu';
import { SectionContainer } from './components/SectionContainer';
import { DefaultSectionHeader } from './components/DefaultSectionHeader';

function AnchorListInner<T>(
  {
    sections,
    renderItem,
    renderSectionHeader,
    keyExtractor,
    ListHeaderComponent,
    ListFooterComponent,
    ListEmptyComponent,
    renderMenu,
    menuPosition = DEFAULT_MENU_POSITION,
    menuStyle,
    menuItemStyle,
    activeMenuStyle,
    initialActiveIndex = DEFAULT_INITIAL_ACTIVE_INDEX,
    onSectionChange,
    scrollAnimationDuration = DEFAULT_SCROLL_ANIMATION_DURATION,
    stickyHeader: _stickyHeader = DEFAULT_STICKY_HEADER,
    anchorOffset = DEFAULT_ANCHOR_OFFSET,
    scrollEventThrottle = DEFAULT_SCROLL_EVENT_THROTTLE,
    contentContainerStyle,
    ...scrollViewProps
  }: AnchorListProps<T>,
  ref: React.Ref<AnchorListRef>
): React.ReactElement {
  const { createLayoutHandler, getLayouts } = useSectionLayouts(sections);

  const {
    activeIndex,
    setScrollRef,
    handleScroll,
    scrollToSection,
    refHandle,
  } = useAnchorScroll({
    sections,
    getLayouts,
    anchorOffset,
    scrollAnimationDuration,
    initialActiveIndex,
    onSectionChange,
  });

  useImperativeHandle(ref, () => refHandle, [refHandle]);

  const handleMenuPress = useCallback(
    (index: number) => {
      scrollToSection(index);
    },
    [scrollToSection]
  );

  const isEmpty = useMemo(
    () => sections.every((s) => s.data.length === 0),
    [sections]
  );

  const isHorizontalLayout = menuPosition === 'top';

  const menuElement = (
    <Menu
      sections={sections}
      activeIndex={activeIndex}
      menuPosition={menuPosition}
      onItemPress={handleMenuPress}
      renderMenu={renderMenu}
      menuStyle={menuStyle}
      menuItemStyle={menuItemStyle}
      activeMenuStyle={activeMenuStyle}
    />
  );

  const listContent = (
    <ScrollView
      ref={setScrollRef}
      onScroll={handleScroll}
      scrollEventThrottle={scrollEventThrottle}
      contentContainerStyle={contentContainerStyle}
      {...scrollViewProps}
    >
      {ListHeaderComponent}

      {isEmpty && ListEmptyComponent
        ? ListEmptyComponent
        : sections.map((section, sectionIndex) => (
            <SectionContainer
              key={section.key}
              onLayout={createLayoutHandler(sectionIndex)}
            >
              {renderSectionHeader ? (
                renderSectionHeader({ section, index: sectionIndex })
              ) : (
                <DefaultSectionHeader section={section} />
              )}

              {section.data.map((item, itemIndex) => {
                const key = keyExtractor
                  ? keyExtractor(item, itemIndex)
                  : `${section.key}-${String(itemIndex)}`;
                return (
                  <React.Fragment key={key}>
                    {renderItem({ item, index: itemIndex, section })}
                  </React.Fragment>
                );
              })}
            </SectionContainer>
          ))}

      {ListFooterComponent}
    </ScrollView>
  );

  return (
    <View
      style={[styles.container, !isHorizontalLayout && styles.rowContainer]}
    >
      {menuPosition !== 'right' && menuElement}
      <View style={styles.listContainer}>{listContent}</View>
      {menuPosition === 'right' && menuElement}
    </View>
  );
}

export const AnchorList = forwardRef(AnchorListInner) as <T>(
  props: AnchorListProps<T> & { ref?: React.Ref<AnchorListRef> }
) => React.ReactElement;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  rowContainer: {
    flexDirection: 'row',
  },
  listContainer: {
    flex: 1,
  },
});
