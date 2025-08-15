export const formatAriary = (amount: number): string => {
  return new Intl.NumberFormat('fr-MG', {
    style: 'currency',
    currency: 'MGA',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatAriarySimple = (amount: number): string => {
  return `${amount.toLocaleString('fr-FR')} Ar`;
};

export const calculateDownPayment = (totalAmount: number, percentage: number): number => {
  return Math.round((totalAmount * percentage) / 100);
};

export const calculateRemainingAmount = (totalAmount: number, downPaymentAmount: number): number => {
  return totalAmount - downPaymentAmount;
};