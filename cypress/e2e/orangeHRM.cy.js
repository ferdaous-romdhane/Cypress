import login from '../pages/login.js'


describe('template spec', () => {
  
  it('passes', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com')

        const log = new login()
        log.visit()
        log.fillUsername('Admin')
        log.fillPassword('admin123')
        log.submit()
        


    cy.title().should('eq','OrangeHRM')
  })


})