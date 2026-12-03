export const standardDomain = 'https://www.saucedemo.com/'
export const standardUser = 'standard_user'
export const standardPassword = 'secret_sauce'
export const loginErrorMessage = 'Epic sadface: Username and password do not match any user in this service'
export const orderCompleteMessage = 'Thank you for your order!'
export const onesieProductName = 'Sauce Labs Onesie'
export const onesieProductDescription = 'Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.'
export const onesieProductPrice = '$7.99'

export const selectors = {
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  burgerMenuButton: '#react-burger-menu-btn',
  logoutButton: '[data-test="logout-sidebar-link"]',
  loginErrorMessage: '[data-test="error"]',
  checkoutFirstName: '[data-test="firstName"]',
  checkoutLastName: '[data-test="lastName"]',
  checkoutPostalCode: '[data-test="postalCode"]',
  addToCartBackpackButton: '[data-test="add-to-cart-sauce-labs-backpack"]',
  addToCartBikeLightButton: '[data-test="add-to-cart-sauce-labs-bike-light"]',
  addToCartTShirtButton: '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]',
  addToCartFleeceJacketButton: '[data-test="add-to-cart-sauce-labs-fleece-jacket"]',
  addToCartOnesieButton: '[data-test="add-to-cart-sauce-labs-onesie"]',
  addToCartAllTheThingsButton: '[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]',
  removeFromCartBackpackButton: '[data-test="remove-sauce-labs-backpack"]',
  removeFromCartBikeLightButton: '[data-test="remove-sauce-labs-bike-light"]',
  removeFromCartTShirtButton: '[data-test="remove-sauce-labs-bolt-t-shirt"]',
  removeFromCartFleeceJacketButton: '[data-test="remove-sauce-labs-fleece-jacket"]',
  removeFromCartOnesieButton: '[data-test="remove-sauce-labs-onesie"]',
  removeFromCartAllTheThingsButton: '[data-test="remove-test.allthethings()-t-shirt-(red)"]',
  shoppingCartBadge: '[data-test="shopping-cart-badge"]',
  inventoryItemName: '.inventory_item_name',
  inventoryItemPrice: '.inventory_item_price',
  checkoutButton: '[data-test="checkout"]',
  continueButton: '[data-test="continue"]',
  finishButton: '[data-test="finish"]',
  completeHeader: '[data-test="complete-header"]',
  backToProductsButton: '[data-test="back-to-products"]',
  title: '[data-test="title"]',
  pdfGenerateButton: '[data-test="generate-pdf-order"]',
  productSortSelector: '[data-test="product-sort-container"]',
  productDetailsName: '[data-test="inventory-item-name"]',
  productDetailsDescription: '[data-test="inventory-item-desc"]',
  productDetailsPrice: '[data-test="inventory-item-price"]'
}

export const login = (username, password) => {
  cy.visit(standardDomain)
  cy.get(selectors.username).type(username)
  cy.get(selectors.password).type(password)
  cy.get(selectors.loginButton).click()
}

export const completeCheckout = () => {
  cy.get(selectors.shoppingCartBadge).click()
  cy.get(selectors.checkoutButton).click()
  cy.get(selectors.checkoutFirstName).type('Dunha')
  cy.get(selectors.checkoutLastName).type('dos Santos')
  cy.get(selectors.checkoutPostalCode).type('1234567')
  cy.get(selectors.continueButton).click()
  cy.get(selectors.finishButton).click()
  cy.contains(orderCompleteMessage).should('be.visible')
}

export const addAllProductsToCart = () => {
  cy.get(selectors.addToCartBackpackButton).click()
  cy.get(selectors.addToCartBikeLightButton).click()
  cy.get(selectors.addToCartFleeceJacketButton).click()
  cy.get(selectors.addToCartTShirtButton).click()
  cy.get(selectors.addToCartOnesieButton).click()
  cy.get(selectors.addToCartAllTheThingsButton).click()
}

export const removeAllProductsFromCart = () => {
  cy.get(selectors.removeFromCartBackpackButton).click()
  cy.get(selectors.removeFromCartBikeLightButton).click()
  cy.get(selectors.removeFromCartFleeceJacketButton).click()
  cy.get(selectors.removeFromCartTShirtButton).click()
  cy.get(selectors.removeFromCartOnesieButton).click()
  cy.get(selectors.removeFromCartAllTheThingsButton).click()
}

export const orderProductsByNameAZ = () => {
  cy.get(selectors.productSortSelector).select('az')

  cy.get(selectors.inventoryItemName).then(($items) => {
    const names = [...$items].map((item) => item.innerText)
    const sortedNames = [...names].sort()

    expect(names).to.deep.equal(sortedNames)
  })
}

export const orderProductsByNameZA = () => {
  cy.get(selectors.productSortSelector).select('za')

  cy.get(selectors.inventoryItemName).then(($items) => {
    const names = [...$items].map((item) => item.innerText)
    const sortedNames = [...names].sort().reverse()

    expect(names).to.deep.equal(sortedNames)
  })
}

export const orderProductsByPriceLowToHigh = () => {
  cy.get(selectors.productSortSelector).select('lohi')

  cy.get(selectors.inventoryItemPrice).then(($prices) => {
    const prices = [...$prices].map((price) => parseFloat(price.innerText.replace('$', '')))
    const sortedPrices = [...prices].sort((a, b) => a - b)

    cy.log(JSON.stringify(sortedPrices))
    expect(prices).to.deep.equal(sortedPrices)
  })
}

export const orderProductsByPriceHighToLow = () => {
  cy.get(selectors.productSortSelector).select('hilo')

  cy.get(selectors.inventoryItemPrice).then(($prices) => {
    const prices = [...$prices].map((price) => parseFloat(price.innerText.replace('$', '')))
    const sortedPrices = [...prices].sort((a, b) => b - a)

    cy.log(JSON.stringify(sortedPrices))
    expect(prices).to.deep.equal(sortedPrices)
  })
}

export const productDetails = {
  [onesieProductName]: {
    description: onesieProductDescription,
    price: onesieProductPrice
  }
}

export const accessProductDetailsPage = (productName) => {

  const product = productDetails[productName]

  cy.contains(selectors.productDetailsName, productName).click()
  cy.url().should('include', '/inventory-item.html')
  cy.get(selectors.productDetailsName).should('have.text', productName)
  cy.get(selectors.productDetailsDescription).should('have.text', product.description)
  cy.get(selectors.productDetailsPrice).should('have.text', product.price)
}