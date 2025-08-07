/**
 * Utility functions for formatting values and changes in the dashboard
 */

/**
 * Formats a numeric value for display in cards
 * @param value - The numeric value to format
 * @returns Formatted string representation
 */
export const formatValue = (value: number): string => {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(2) + 'M';
  } else if (value >= 1000) {
    return (value / 1000).toFixed(2) + 'K';
  } else if (value === 0) {
    return '0';
  } else {
    return value.toLocaleString();
  }
};

/**
 * Formats a change value for display
 * @param value - The change value to format
 * @returns Formatted string representation with sign
 */
export const formatChange = (value: number): string => {
  if (value > 0) {
    return `+${formatValue(value)}`;
  } else if (value < 0) {
    return `-${formatValue(Math.abs(value))}`;
  } else {
    return '0';
  }
};

/**
 * Formats currency values
 * @param amount - The amount to format
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Formats percentage values
 * @param value - The percentage value to format
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted percentage string
 */
export const formatPercentage = (value: number, decimals: number = 2): string => {
  return `${value.toFixed(decimals)}%`;
};
