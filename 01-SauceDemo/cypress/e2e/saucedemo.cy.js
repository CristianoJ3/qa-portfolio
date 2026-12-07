import {
  standardDomain,
  standardUser,
  standardPassword,
  loginErrorMessage,
  selectors,
  login,
  completeCheckout,
  addAllProductsToCart,
  removeAllProductsFromCart,
  orderProductsByNameAZ,
  orderProductsByNameZA,
  orderProductsByPriceLowToHigh,
  orderProductsByPriceHighToLow,
  accessProductDetailsPage,
  addAndRemoveProductFromCart,
  products
} from './helpers'

describe('CT-001 - Login bem-sucedido', () => {
  it('deve realizar o login com credenciais válidas', () => {
    login(standardUser, standardPassword)
    cy.url().should('include', '/inventory.html')
  })
})

describe('CT-002 - Logout bem-sucedido', () => {
  it('deve realizar o logout com sucesso', () => {
    login(standardUser, standardPassword)
    cy.get(selectors.burgerMenuButton).click()
    cy.get(selectors.logoutButton).click()
    cy.url().should('eq', standardDomain)
  })
})

describe('CT-003 - Pedido bem-sucedido', () => {
  it('deve completar o pedido com sucesso', () => {
    login(standardUser, standardPassword)
    cy.get(selectors.addToCartBackpackButton).click()
    cy.get(selectors.addToCartTShirtButton).click()
    completeCheckout()
    cy.get(selectors.pdfGenerateButton).click()
    cy.get(selectors.backToProductsButton).click()
    cy.get(selectors.title).should('have.text', 'Products')
  })
})

describe('CT-004 - Falha no login - usuário inválido', () => {
  it('deve exibir mensagem de erro ao tentar login com usuário inválido', () => {
    cy.visit(standardDomain)
    cy.get(selectors.username).type('abobora').should('not.have.value', standardUser)
    cy.get(selectors.password).type(standardPassword)
    cy.get(selectors.loginButton).click()
    cy.contains(loginErrorMessage).should('be.visible')
  })
})

describe('CT-005 - Falha no login - senha inválida', () => {
  it('deve exibir mensagem de erro ao tentar login com senha inválida', () => {
    cy.visit(standardDomain)
    cy.get(selectors.username).type(standardUser)
    cy.get(selectors.password).type('abobora').should('not.have.value', standardPassword)
    cy.get(selectors.loginButton).click()
    cy.contains(loginErrorMessage).should('be.visible')
  })
})

describe('CT-006 - Adicionar produtos ao carrinho', () => {
  it('deve adicionar produtos ao carrinho com sucesso', () => {
    login(standardUser, standardPassword)
    addAllProductsToCart()
    cy.get(selectors.shoppingCartBadge).should('have.text', '6')
    cy.get(selectors.shoppingCartBadge).click()
    cy.get(selectors.inventoryItemName).should('have.length', 6)
  })
})

describe('CT-007 - Remover produtos do carrinho', () => {
  it('deve remover produtos do carrinho com sucesso', () => {
    login(standardUser, standardPassword)
    addAllProductsToCart()
    cy.get(selectors.shoppingCartBadge).click()
    removeAllProductsFromCart()
    cy.get(selectors.shoppingCartBadge).should('not.exist')
    cy.get(selectors.inventoryItemName).should('not.exist')
  })
})

describe('CT-008 - Ordenar produtos de A-Z e Z-A', () => {
  it('deve ordenar os produtos de A-Z e Z-A com sucesso', () => {
    login(standardUser, standardPassword)
    orderProductsByNameAZ()
    orderProductsByNameZA()
  })
})

describe('CT-009 - Ordenar produtos por preço (menor para maior e maior para menor)', () => {
  it('deve ordenar os produtos por preço (menor para maior e maior para menor) com sucesso', () => {
    login(standardUser, standardPassword)
    orderProductsByPriceLowToHigh()
    orderProductsByPriceHighToLow()
  })
})

describe('CT-010 - Acessar página de detalhes do produto', () => {
  it('deve acessar a página de detalhes do produto com sucesso', () => {
    login(standardUser, standardPassword)
    accessProductDetailsPage(products.onesie)
    cy.get(selectors.backToProductsButton).click()
    accessProductDetailsPage(products.bikeLight)
  })
})

describe('CT-011 - Adicionar e remover produtos do carrinho na página de detalhes do produto', () => {
  it('deve adicionar e remover produtos do carrinho na página de detalhes do produto com sucesso', () => {
    login(standardUser, standardPassword)
    addAndRemoveProductFromCart(products.backpack)
    addAndRemoveProductFromCart(products.bikeLight)
    addAndRemoveProductFromCart(products.boltTShirt)
    addAndRemoveProductFromCart(products.fleeceJacket)
    addAndRemoveProductFromCart(products.onesie)
    addAndRemoveProductFromCart(products.allTheThingsTShirt)
  })
})