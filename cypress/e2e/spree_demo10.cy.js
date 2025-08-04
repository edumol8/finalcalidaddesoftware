describe('Spree Commerce Demo 10', () => {
  it('enviar informacion de contacto', () => {
    cy.visit('https://www.demoblaze.com/index.html')


    cy.get(':nth-child(2) > .nav-link').contains('Contact')
    cy.get(':nth-child(2) > .nav-link').click()
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-body > form > :nth-child(1) > .form-control-label').contains('Contact Email:')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-body > form > :nth-child(2) > .form-control-label').contains('Contact Name:')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-body > form > :nth-child(3) > .form-control-label').contains('Message:')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-footer > .btn-secondary').contains('Close')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').contains('Send message')


    cy.get('#recipient-email').type('NTUMA6749@pucesm.edu.ec')
    cy.get('#recipient-name').type('NashlaT')
    cy.get('#message-text').type('Hola, me gustaria saber mas sobre los productos que tienen en la tienda')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()

      cy.on('window:alert', (str) => {
    expect(str).to.equal('Thanks for the message!!'); });

  });
});
