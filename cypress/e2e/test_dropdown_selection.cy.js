describe('Dropdown Selection Test', () => {
    it('test to select the dropdwon value', () => {


        //1. Visit the URL
        cy.visit('https://demo.guru99.com/test/newtours/register.php')


        //2. Select the dropdown value
        cy.get('select[name="country"]').select('INDIA')


        //3. Assertion total number of countries
        cy.get('select[name="country"]>option').should('have.length', 264)


    })
})

        
    