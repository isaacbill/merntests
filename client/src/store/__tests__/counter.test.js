import reducer from '../../store/counter';

test('increment increases count', () => {
  const initial = { count: 0 };
  const next = reducer(initial, { type: 'INCREMENT' });
  expect(next.count).toBe(1);
});
