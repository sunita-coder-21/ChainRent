/**
 * Utility functions for formatting addresses, currencies, and numbers.
 */

/**
 * Truncates a Stellar public address to a standard readable format: G...ABCD
 * @param address The full Stellar public key
 * @param chars Number of characters to preserve on each end (default: 4)
 */
export const truncateAddress = (address: string | null | undefined, chars = 4): string => {
  if (!address) return '';
  if (address.length <= chars * 2) return address;
  return `${address.substring(0, chars)}...${address.substring(address.length - chars)}`;
};

/**
 * Formats a number of XLM into a standardized currency display with commas
 * @param amount The number of XLM
 * @param maxDecimals The maximum fraction digits allowed (default: 2)
 */
export const formatXLM = (amount: number, maxDecimals = 2): string => {
  return amount.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }) + ' XLM';
};
