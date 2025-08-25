

import loginWithElements from '../pages/loginWithElements'


 describe('login with elements', () => {

      it('login test', () => {

        cy.fixture('credancials').then((data) => {
                   
                    

                    const log = new loginWithElements()
                    log.visit()
                    log.fillUsername(data.userName)
                    log.fillPassword(data.Password)
                    log.submit()
                    cy.title().should('eq', data.message)
                    cy.screenshot()


        })

      })

      it.only('login test with login () ', () => {


            cy.login('admin', 'admin123')
            cy.title().should('eq', 'OrangeHRM')



        })

    })

