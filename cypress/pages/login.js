class login{


    visit(){
        cy.visit('https://opensource-demo.orangehrmlive.com')
    }
     

    fillUsername(name){
        const username = cy.get('input[name="username"]')
        username.type(name)
    }

    fillPassword(password){
        const pass = cy.get('input[name="password"]')
        pass.type(password)
    }

    submit(){
        const button = cy.get('button[type="submit"]')
        button.click()
    }
}
export default login