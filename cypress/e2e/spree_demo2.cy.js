describe('Spree Commerce Demo 2', () => {
  it('navegacion por categoria', () => {
    cy.visit('https://www.demoblaze.com/index.html')
    cy.get("[onclick=\"byCat('phone')\"]").click()

    cy.get(':nth-child(1) > .card > :nth-child(1) > .card-img-top')
    cy.get(':nth-child(1) > .card > .card-block > .card-title').contains('Samsung galaxy s6')
    cy.get(':nth-child(1) > .card > .card-block > h5').contains('$360')
    cy.get(':nth-child(1) > .card > .card-block > #article').contains('The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it')

    cy.get("[onclick=\"byCat('notebook')\"]").click()
    cy.get(':nth-child(1) > .card > :nth-child(1) > .card-img-top')
    cy.get(':nth-child(1) > .card > .card-block > .card-title > .hrefch').contains('Sony vaio i5')
    cy.get(':nth-child(1) > .card > .card-block > h5').contains('$790')
    cy.get(':nth-child(1) > .card > .card-block > #article').contains('Sony is so confident that the VAIO S is a superior ultraportable laptop that')

    cy.get("[onclick=\"byCat('monitor')\"]").click()
    cy.get(':nth-child(1) > .card > :nth-child(1) > .card-img-top')
    cy.get(':nth-child(1) > .card > .card-block > .card-title').contains('Apple monitor 24')
    cy.get(':nth-child(1) > .card > .card-block > h5').contains('$400')
    cy.get(':nth-child(1) > .card > .card-block > #article').contains('LED Cinema Display features a 27-inch glossy LED-backlit TFT active-')


  });
});
