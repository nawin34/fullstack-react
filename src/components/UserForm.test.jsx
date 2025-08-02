

import { render, screen } from '@testing-library/react';
import UserList from './UserList';
// Uncomment the following line if you are using Vitest or another runner that requires explicit import
// import { test, expect } from 'vitest';
import {  test, expect,} from '@jest/globals';

test('renders UserList heading', () => {
  render(<UserList onEdit={() => {}} />);
  const heading = screen.getByText(/User List/i);
  expect(heading).toBeInTheDocument();
});
