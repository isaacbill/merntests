import { render } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import useCounter from '../../hooks/useCounter';
import React from 'react';

// Helper component to test the hook
function HookWrapper({ initialValue, callback }) {
  const result = useCounter(initialValue);
  callback(result);
  return null;
}

test('increments counter', () => {
  let counter;
  render(<HookWrapper initialValue={0} callback={(res) => (counter = res)} />);

  act(() => counter.increment());

  expect(counter.count).toBe(1);
});

test('decrements counter', () => {
  let counter;
  render(<HookWrapper initialValue={2} callback={(res) => (counter = res)} />);

  act(() => counter.decrement());

  expect(counter.count).toBe(1);
});

test('resets counter', () => {
  let counter;
  render(<HookWrapper initialValue={5} callback={(res) => (counter = res)} />);

  act(() => {
    counter.increment();
    counter.reset();
  });

  expect(counter.count).toBe(5);
});
