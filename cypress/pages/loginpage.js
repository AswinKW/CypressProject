// locators


let usernameInput = 'input[id="user-name"]'
let passwordInput = 'input[id="password"]'
let loginButton = 'input[name="login-button"]'
let errorMessage = 'h3[data-test="error"]'
let productsTitle = '.title'




// functions


export function loginToSwagLab(username, password) {


    cy.get(usernameInput).type(username)
    cy.get(passwordInput).type(password)
    cy.get(loginButton).click()
}


export function validateLoginSuccess() {


    //5. verify that products page is displayed
    cy.get(productsTitle).should('have.text', 'Products')


    //6. Verify that the url contains inventory.html
    cy.url().should('include', 'inventory.html')
}


export function validateLoginFailure(errMsg) {


    //5. verify that error message is displayed
    cy.get(errorMessage).should('be.visible')


    //6. Verify that the error message contains the right text
    cy.get(errorMessage).should('have.text', errMsg)
}
