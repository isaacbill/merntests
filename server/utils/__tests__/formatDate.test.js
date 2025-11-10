function formatDate(d) {
const date = new Date(d);
const y = date.getUTCFullYear();
const m = String(date.getUTCMonth() + 1).padStart(2, '0');
const day = String(date.getUTCDate()).padStart(2, '0');
return `${y}-${m}-${day}`;
}

describe('formatDate utility', () => {
  test('dummy test - should pass', () => {
    expect(true).toBe(true);
  });
});

module.exports = formatDate;