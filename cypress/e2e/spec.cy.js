describe('template spec', () => {
  
  
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })


  it('fixtures', () => {

    cy.fixture('example.json').then((data)  => {
        cy.log(data.name)
        cy.log(data.email)
        
       })
   })
})