import {
    loginToSwagLab,
    validateLoginSuccess,
    validateLoginFailure
} from '../pages/loginPage'


describe('Swag lab login related test cases', () => {


    //before each block to launch the browser
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
        console.log('Swag lab application launched')
    })


    it('Open Swaglab and login with valid credentials', () => {


        let username = 'standard_user'
        let password = 'secret_sauce'


        loginToSwagLab(username, password)
        validateLoginSuccess()
    })


    it('Open Swaglab and login with invalid credentials', () => {


        let username = 'standard_user'
        let password = 'secret_invalid'
        let errMsg = 'Epic sadface: Username and password do not match any user in this service'


        loginToSwagLab(username, password)
        validateLoginFailure(errMsg)


    })


    it('Open Swaglab and login with locked out user', () => {


        let username = 'locked_out_user'
        let password = 'secret_sauce'
        let errMsg = 'Epic sadface: Sorry, this user has been locked out.'


        loginToSwagLab(username, password)
        validateLoginFailure(errMsg)


    })
})
