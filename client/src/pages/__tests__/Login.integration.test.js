// src/pages/__tests__/Login.integration.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Login from '../Login';

test('shows welcome after successful login', async () => {
  render(<Login />);

  // Use the actual label "Username" instead of "Email"
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'admin' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(await screen.findByText(/welcome/i)).toBeInTheDocument();
});
