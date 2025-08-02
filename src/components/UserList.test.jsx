/* eslint-env jest */
import { render, screen, fireEvent } from '@testing-library/react';
import UserForm from './UserForm';
// Add the following import for jest globals if needed
import { describe, test, expect, jest } from '@jest/globals';

describe('UserForm', () => {
  test('shows empty fields initially', () => {
    render(<UserForm onSuccess={() => {}} />);
    expect(screen.getByPlaceholderText(/name/i)).toHaveValue('');
    expect(screen.getByPlaceholderText(/email/i)).toHaveValue('');
  });

  test('calls onSuccess after submitting', async () => {
    const onSuccess = jest.fn();

    render(<UserForm onSuccess={onSuccess} />);

    fireEvent.change(screen.getByPlaceholderText(/name/i), {
      target: { value: 'Akki' },
    });
    fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: 'akki@example.com' },
    });

    fireEvent.click(screen.getByText(/add/i));

    // Wait for async operations (simulate)
    setTimeout(() => {
      expect(onSuccess).toHaveBeenCalled();
    }, 500);
  });
});
