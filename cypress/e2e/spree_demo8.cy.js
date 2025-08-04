describe('Spree Commerce Demo 8', () => {
  it('proceso de compra', () => {
   cy.visit('https://www.demoblaze.com/index.html')
    cy.get('#login2').click()
    cy.get('#loginusername').type('NashlaT')
    cy.get('#loginpassword').type('12345678')
    cy.get('#logInModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()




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
    cy.get('.col-sm-12 > .btn').click()


    cy.get('#cartur').click()

    cy.get('.col-lg-1 > .btn').contains('Place Order')
    cy.get('.col-lg-1 > .btn').click()
    cy.get('#name').type('Eduardonash')
    cy.get('#country').type('Ecuador')
    cy.get('#city').type('Portoviejo')
    cy.get('#card').type('1234567890123456')
    cy.get('#month').type('12')
    cy.get('#year').type('2029')
    cy.get('#orderModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').contains('Purchase')
    cy.get('#orderModal > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click()

    cy.get('.sweet-alert > h2').contains('Thank you for your purchase!')
    cy.get('.confirm').contains('OK')
    cy.get('.confirm').click()

  });
});
