class loginWithElements{


     elements = {
        username : () => cy.get('input[name="username"]'),
        password : () => cy.get('input[name="password"]'),
        submitButton : () => cy.get('button[type="submit"]')
        }


    visit(){
        cy.visit('https://opensource-demo.orangehrmlive.com')
    }
     

    fillUsername(name){

        const username = this.elements.username()
        username.type(name)
    }

    fillPassword(password){

        const pass = this.elements.password()
        pass.type(password)
    }

    submit(){

        const button = this.elements.submitButton()
        button.click()


    }
}
export default loginWithElements