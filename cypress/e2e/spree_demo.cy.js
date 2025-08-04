describe('Spree Commerce Demo 1', () => {
  it('validar pagina de inicio', () => {
    cy.visit('https://www.demoblaze.com/index.html')
    cy.get('#nava')
    cy.get('#cat')
  
    cy.get('#narvbarx')
    cy.get('.active > .nav-link').contains('Home')


    cy.get('.active > .d-block')
    cy.get('.carousel-control-prev-icon')
    cy.get('.carousel-control-next-icon')


    cy.get("[onclick=\"byCat('phone')\"]")
    cy.get("[onclick=\"byCat('notebook')\"]")
    cy.get("[onclick=\"byCat('monitor')\"]")

    cy.get('#tbodyid')

    cy.get('#footc')
    cy.get('.py-5')
    cy.get('.m-0').contains('Copyright © Product Store 2017')

  });
});
