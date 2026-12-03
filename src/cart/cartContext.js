import { createContext } from 'react';

export const CartContext = createContext(null);

// Courier charge added at checkout: ₹100 for one book, ₹160 for two or more.
export function getShippingFee(bookCount) {
  if (bookCount <= 0) return 0;
  return bookCount === 1 ? 100 : 160;
}

export const BOOK_FORMATS = ['Paperback', 'Hardcover Edition'];
