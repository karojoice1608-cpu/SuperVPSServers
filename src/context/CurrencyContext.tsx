import React, { createContext, useContext, useState } from 'react';

export type CurrencyCode = 'INR' | 'USD';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatAmount: (inrAmount: number, usdAmount: number) => string;
  symbol: string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const formatAmount = (inrAmount: number, usdAmount: number): string => {
    if (currency === 'INR') {
      const rounded = Math.round(inrAmount * 100) / 100;
      const decimals = Number.isInteger(rounded) ? 0 : 2;
      return `₹${rounded.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}`;
    }
    const roundedUsd = Math.round(usdAmount * 100) / 100;
    const usdDecimals = Number.isInteger(roundedUsd) ? 0 : 2;
    return `$${roundedUsd.toLocaleString('en-US', {
      minimumFractionDigits: usdDecimals,
      maximumFractionDigits: usdDecimals,
    })}`;
  };

  const symbol = currency === 'INR' ? '₹' : '$';

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatAmount, symbol }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextValue => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
};
