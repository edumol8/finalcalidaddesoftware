describe('Spree Commerce Demo 3', () => {
  it('visualizacion de producto', () => {
    cy.visit('https://www.demoblaze.com/index.html')
    cy.get("[onclick=\"byCat('phone')\"]").click()

    cy.get(':nth-child(1) > .card > :nth-child(1) > .card-img-top')
    cy.get(':nth-child(1) > .card > .card-block > .card-title').contains('Samsung galaxy s6')
    cy.get(':nth-child(1) > .card > .card-block > h5').contains('$360')
    cy.get(':nth-child(1) > .card > .card-block > #article').contains('The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it')

    cy.get(':nth-child(1) > .card > :nth-child(1) > .card-img-top').click()
    cy.get('.name').contains('Samsung galaxy s6')
    cy.get('.price-container').contains('$360 *includes tax')
    cy.get('strong').contains('Product description')
    cy.get('#more-information > p').contains('The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.')
    cy.get('.col-sm-12 > .btn')

  });
});
