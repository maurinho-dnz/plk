export const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });
};

export const formatNumber = (num: number, decimals: number = 2): string => {
    return num.toFixed(decimals);
};

export const formatCurrency = (amount: number, currencySymbol: string = '$'): string => {
    return `${currencySymbol}${formatNumber(amount)}`;
};