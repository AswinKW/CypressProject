// cypress test to validate add to cart functionality in swag labs application


import {
    loginToSwagLab,
    validateLoginSuccess
} from '../pages/loginPage'


import {
    addItemToCart,
    goToCart,
    validateItemInCart
} from '../pages/homePage'


describe('Swag lab add to cart test cases', () => {


    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
        console.log('Swag lab application launched')
    })


    it('Open Swaglab, login and add item to cart', () => {


        let username = 'standard_user'
        let password = 'secret_sauce'
        let itemName = 'Sauce Labs Bike Light'


        loginToSwagLab(username, password)
        validateLoginSuccess()
        addItemToCart(itemName)
        goToCart()
        validateItemInCart(itemName)
    })


})
