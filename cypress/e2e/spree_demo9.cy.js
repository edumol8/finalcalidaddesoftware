describe('Spree Commerce Demo 9', () => {
  it('validar pestana de contacto y sobre nosotros', () => {
    cy.visit('https://www.demoblaze.com/index.html')


    cy.get(':nth-child(2) > .nav-link').contains('Contact')
    cy.get(':nth-child(2) > .nav-link').click()
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-body > form > :nth-child(1) > .form-control-label').contains('Contact Email:')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-body > form > :nth-child(2) > .form-control-label').contains('Contact Name:')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-body > form > :nth-child(3) > .form-control-label').contains('Message:')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-footer > .btn-secondary').contains('Close')
    cy.get('#exampleModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').contains('Send message')

    cy.visit('https://www.demoblaze.com/index.html')
    cy.get(':nth-child(3) > .nav-link').contains('About us')
    cy.get(':nth-child(3) > .nav-link').click()
    cy.get('#videoModalLabel').contains('About us')
    cy.get('#videoModal > .modal-dialog > .modal-content > .modal-body')
    cy.get('#videoModal > .modal-dialog > .modal-content > .modal-footer > .btn').contains('Close')



  });
});
