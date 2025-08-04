describe('Spree Commerce Demo 7', () => {
  it('eliminar prodcuto del carrito', () => {
    cy.visit('https://www.demoblaze.com/index.html')
    cy.get('#login2').click()
    cy.get('#loginusername').type('NashlaT')
    cy.get('#loginpassword').type('12345678')
    cy.get('#logInModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()

    //entrar a laptops
    cy.get("[onclick=\"byCat('notebook')\"]").click()
    cy.get(':nth-child(1) > .card > .card-block > .card-title > .hrefch').contains('Sony vaio i5')
    cy.get(':nth-child(1) > .card > .card-block > .card-title > .hrefch').click()
    cy.get('.col-sm-12 > .btn').click()
    cy.get('#cartur').click()
    cy.get('.success > :nth-child(4) > a').contains('Delete')
    cy.get('.success > :nth-child(4) > a').click()


  });
});
