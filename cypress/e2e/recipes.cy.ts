describe('Recetas Jr - pruebas funcionales', () => {
  beforeEach(() => cy.visit('/'));

  it('muestra el catálogo inicial de recetas', () => {
    cy.contains('Recetas Jr').should('be.visible');
    cy.get('[data-cy="recipe-card"]').should('have.length.at.least', 3);
    cy.contains('Pozole rojo').should('be.visible');
  });

  it('filtra las recetas por nombre', () => {
    // Cypress centra el control para que la barra fija de Ionic no lo cubra.
    cy.get('[data-cy="search"]')
      .should('be.visible')
      .type('pozole');

    cy.get('[data-cy="recipe-card"]').should('have.length', 1);
    cy.contains('Pozole rojo').should('be.visible');
  });
});
