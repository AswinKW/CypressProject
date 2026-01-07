// locators ===================================================


let addToCartButton = 'button[name="add-to-cart"]'
let cartLink = 'a.shopping_cart_link'
let inventoryItemName = 'div.inventory_item_name'


// functions =================================================
export function addItemToCart(itemName) {


    cy.contains(itemName).click()
    cy.get(addToCartButton).click()
}


export function goToCart() {
    cy.get(cartLink).click()
}


export function validateItemInCart(itemName) {
    cy.contains(itemName).should('be.visible')
    cy.get(inventoryItemName).should('have.text', itemName)
}

