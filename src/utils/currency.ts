export const formatCurrency = (amount: number, currency: string = 'USD') => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};

export const convertCurrency = async (amount: number, fromCurrency: string, toCurrency: string) => {
  // Placeholder for real conversion logic, assuming usage of some API
  const conversionRate = 1; // This should be fetched from a reliable source
  return amount * conversionRate;
};