describe('Spree Commerce Demo 5', () => {
  it('INICIAR SESION', () => {
    cy.visit('https://www.demoblaze.com/index.html')
   cy.get('#login2').click()
   cy.get('#loginusername').type('NashlaT')
   cy.get('#loginpassword').type('12345678')
   cy.get('#logInModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()
   cy.get('#nameofuser').contains('Welcome NashlaT')
  
  });
});
