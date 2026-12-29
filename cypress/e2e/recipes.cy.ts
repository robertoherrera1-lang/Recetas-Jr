describe('Recetas Jr - pruebas funcionales', () => {
  beforeEach(() => cy.visit('/'));

  it('muestra el catálogo inicial de recetas', () => {
    cy.contains('Recetas Jr').should('be.visible');
    cy.get('[data-cy="recipe-card"]').should('have.length.at.least', 3);
    cy.contains('Pozole rojo').should('be.visible');
  });

  it('filtra las recetas por nombre', () => {
    cy.get('[data-cy="search"]')
      // Mantiene el campo debajo de la barra fija de Ionic antes de escribir.
      .scrollIntoView({ offset: { top: 140, left: 0 } })
      .should('be.visible')
      .click()
      .type('pozole');

    cy.get('[data-cy="recipe-card"]').should('have.length', 1);
    cy.contains('Pozole rojo').should('be.visible');
  });
});
