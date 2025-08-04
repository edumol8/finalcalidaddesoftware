describe('Spree Commerce Demo 4', () => {
  it('registrarse', () => {
    cy.visit('https://www.demoblaze.com/index.html')
    cy.get('#signin2').click()
    cy.get('#sign-username').type('NashlaT')
    cy.wait(1000);
    cy.get('#sign-password').type('12345678')
    cy.wait(1000);

    cy.get('#signInModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()
  
  });
});
