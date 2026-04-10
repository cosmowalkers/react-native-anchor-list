import { findActiveSection } from '../utils';
import type { SectionLayout } from '../types';

describe('findActiveSection', () => {
  const layouts: SectionLayout[] = [
    { key: 'a', y: 0, height: 200 },
    { key: 'b', y: 200, height: 300 },
    { key: 'c', y: 500, height: 150 },
    { key: 'd', y: 650, height: 250 },
  ];

  it('returns 0 for empty layouts', () => {
    expect(findActiveSection(100, [])).toBe(0);
  });

  it('returns 0 when scrollY is at the top', () => {
    expect(findActiveSection(0, layouts)).toBe(0);
  });

  it('returns the first section when scrollY is within first section', () => {
    expect(findActiveSection(50, layouts)).toBe(0);
    expect(findActiveSection(199, layouts)).toBe(0);
  });

  it('returns the second section when scrollY reaches it', () => {
    expect(findActiveSection(200, layouts)).toBe(1);
    expect(findActiveSection(350, layouts)).toBe(1);
  });

  it('returns the third section when scrollY reaches it', () => {
    expect(findActiveSection(500, layouts)).toBe(2);
    expect(findActiveSection(600, layouts)).toBe(2);
  });

  it('returns the last section when scrollY exceeds all offsets', () => {
    expect(findActiveSection(1000, layouts)).toBe(3);
  });

  it('returns 0 for negative scrollY', () => {
    expect(findActiveSection(-10, layouts)).toBe(0);
  });

  it('handles single section', () => {
    const single: SectionLayout[] = [{ key: 'only', y: 0, height: 500 }];
    expect(findActiveSection(0, single)).toBe(0);
    expect(findActiveSection(250, single)).toBe(0);
  });

  it('handles exact boundary values', () => {
    // At y=200, section B starts, so B should be active
    expect(findActiveSection(200, layouts)).toBe(1);
    // At y=500, section C starts
    expect(findActiveSection(500, layouts)).toBe(2);
    // At y=650, section D starts
    expect(findActiveSection(650, layouts)).toBe(3);
  });
});
