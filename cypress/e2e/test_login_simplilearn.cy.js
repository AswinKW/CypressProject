describe('Simplilearn login related test cases', () => {
    it ('Open Simplilearn and login with invalid credentials', () => {
        // 1. Launch the application
        cy.visit('https://accounts.simplilearn.com/')

        // 2.  Enter the username
        let username = 'abc@xyz.com'
        cy.get('input[name="user_login"]').type(username)

        // 3. Enter the password
        let password = 'abc@1234'
        cy.get('input[id="password"]').type(password)

         //4. Click on remember me checkbox
        cy.get('input[name="rememberMe"]').click()

        // 5. Click on login button
        cy.get('input[name="btnlogin"]').click()

            })
}
)