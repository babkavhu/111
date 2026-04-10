import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

// Прямой импорт
import { Cart } from './Cart';

describe('Cart Component', () => {
  it('renders the cart title', () => {
    render(<Cart />);
    expect(screen.getByText('Shopping Cart')).toBeInTheDocument();
  });
});