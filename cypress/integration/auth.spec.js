describe('Auth flow', () => {
  it('registers a user', () => {
    cy.visit('/register');
    cy.get('[data-cy=name]').type('Bob');
    cy.get('[data-cy=email]').type('bob@example.com');
    cy.get('[data-cy=password]').type('password');
    cy.get('[data-cy=submit]').click();
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome, Bob');
  });

  it('logs in', () => {
    cy.visit('/login');
    cy.get('[data-cy=email]').type('bob@example.com');
    cy.get('[data-cy=password]').type('password');
    cy.get('[data-cy=submit]').click();
    cy.contains('Dashboard');
  });
});
