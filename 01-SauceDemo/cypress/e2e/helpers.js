export const standardDomain = 'https://www.saucedemo.com/'
export const standardUser = 'standard_user'
export const standardPassword = 'secret_sauce'
export const loginErrorMessage = 'Epic sadface: Username and password do not match any user in this service'
export const orderCompleteMessage = 'Thank you for your order!'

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
  productDetailsPrice: '[data-test="inventory-item-price"]',
  backToProductsButton: '[data-test="back-to-products"]',
  addToCartButton: '[data-test="add-to-cart"]',
  removeFromCartButton: '[data-test="remove"]'
}

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: '$29.99'
  },

  bikeLight: {
    name: 'Sauce Labs Bike Light',
    description: "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    price: '$9.99'
  },

  boltTShirt: {
    name: 'Sauce Labs Bolt T-Shirt',
    description: "Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.",
    price: '$15.99'
  },

  fleeceJacket: {
    name: 'Sauce Labs Fleece Jacket',
    description: "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
    price: '$49.99'
  },

  onesie: {
    name: 'Sauce Labs Onesie',
    description: "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
    price: '$7.99'
  },

  allTheThingsTShirt: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    description: 'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.',
    price: '$15.99'
  }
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

export const accessProductDetailsPage = (product) => {

  if (!product) {
    throw new Error('Produto não encontrado.')
  }
  
  cy.contains(selectors.inventoryItemName, product.name).click()
  cy.url().should('include', '/inventory-item.html')
  cy.get(selectors.productDetailsName).should('have.text', product.name)
  cy.get(selectors.productDetailsDescription).should('have.text', product.description)
  cy.get(selectors.productDetailsPrice).should('have.text', product.price)
}

export const addAndRemoveProductFromCart = (product) => {
    
    accessProductDetailsPage(product)
    
    cy.get(selectors.addToCartButton).click()
    cy.get(selectors.shoppingCartBadge).should('have.text', '1')
    cy.get(selectors.removeFromCartButton).click()
    cy.get(selectors.shoppingCartBadge).should('not.exist')
    cy.get(selectors.backToProductsButton).click()
}