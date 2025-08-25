import loginWithElements from '../pages/loginWithElements'


 describe('login with elements', () => {

      it('login test', () => {
        const log = new loginWithElements()
        log.visit()
        log.fillUsername('Admin')
        log.fillPassword('admin123')
        log.submit()
        
        cy.title().should('eq','OrangeHRM')
      })

    })

