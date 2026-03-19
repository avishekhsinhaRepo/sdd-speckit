import { describe, it, expect } from 'vitest';
import { formatCurrency, formatRating, formatDeliveryTime } from '../../src/utils/formatters';

describe('formatCurrency', () => {
  it('formats price correctly', () => {
    expect(formatCurrency(12.99)).toBe('$12.99');
    expect(formatCurrency(100)).toBe('$100.00');
    expect(formatCurrency(0)).toBe('$0.00');
  });

  it('handles decimal prices', () => {
    expect(formatCurrency(9.5)).toBe('$9.50');
    expect(formatCurrency(15.75)).toBe('$15.75');
  });
});

describe('formatRating', () => {
  it('formats rating with star', () => {
    expect(formatRating(4.5)).toBe('4.5 ★');
    expect(formatRating(5)).toBe('5 ★');
    expect(formatRating(3.7)).toBe('3.7 ★');
  });

  it('handles missing rating', () => {
    expect(formatRating(undefined)).toBe('No rating');
  });

  it('handles zero rating', () => {
    expect(formatRating(0)).toBe('0 ★');
  });
});

describe('formatDeliveryTime', () => {
  it('returns time when present', () => {
    expect(formatDeliveryTime('25-35 min')).toBe('25-35 min');
    expect(formatDeliveryTime('45 min')).toBe('45 min');
  });

  it('returns default when missing', () => {
    expect(formatDeliveryTime(undefined)).toBe('Time varies');
  });
});
