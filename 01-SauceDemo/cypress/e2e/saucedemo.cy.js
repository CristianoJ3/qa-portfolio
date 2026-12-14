import {
  config,
  selectors,
  buttons,
  products,
  functions
} from './helpers'

describe('CT-001 - Login bem-sucedido', () => {
  it('deve realizar o login com credenciais válidas', () => {
    functions.login(config.standardUser, config.standardPassword)
    cy.url().should('include', '/inventory.html')
  })
})

describe('CT-002 - Logout bem-sucedido', () => {
  it('deve realizar o logout com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    cy.get(buttons.burgerMenuButton).click()
    cy.get(buttons.logoutButton).click()
    cy.url().should('eq', config.standardDomain)
  })
})

describe('CT-003 - Pedido bem-sucedido', () => {
  it('deve completar o pedido com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    cy.get(buttons.addToCartBackpackButton).click()
    cy.get(buttons.addToCartTShirtButton).click()
    functions.completeCheckout()
    cy.get(buttons.pdfGenerateButton).click()
    cy.get(buttons.backToProductsButton).click()
    cy.get(selectors.title).should('have.text', 'Products')
  })
})

describe('CT-004 - Falha no login - usuário inválido', () => {
  it('deve exibir mensagem de erro ao tentar login com usuário inválido', () => {
    cy.visit(config.standardDomain)
    cy.get(selectors.username).type('abobora').should('not.have.value', config.standardUser)
    cy.get(selectors.password).type(config.standardPassword)
    cy.get(buttons.loginButton).click()
    cy.contains(config.loginErrorMessage).should('be.visible')
  })
})

describe('CT-005 - Falha no login - senha inválida', () => {
  it('deve exibir mensagem de erro ao tentar login com senha inválida', () => {
    cy.visit(config.standardDomain)
    cy.get(selectors.username).type(config.standardUser)
    cy.get(selectors.password).type('abobora').should('not.have.value', config.standardPassword)
    cy.get(buttons.loginButton).click()
    cy.contains(config.loginErrorMessage).should('be.visible')
  })
})

describe('CT-006 - Adicionar produtos ao carrinho', () => {
  it('deve adicionar produtos ao carrinho com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    functions.addAllProductsToCart()
    cy.get(selectors.shoppingCartBadge).should('have.text', '6')
    cy.get(selectors.shoppingCartBadge).click()
    cy.get(selectors.inventoryItemName).should('have.length', 6)
  })
})

describe('CT-007 - Remover produtos do carrinho', () => {
  it('deve remover produtos do carrinho com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    functions.addAllProductsToCart()
    cy.get(selectors.shoppingCartBadge).click()
    functions.removeAllProductsFromCart()
    cy.get(selectors.shoppingCartBadge).should('not.exist')
    cy.get(selectors.inventoryItemName).should('not.exist')
  })
})

describe('CT-008 - Ordenar produtos de A-Z e Z-A', () => {
  it('deve ordenar os produtos de A-Z e Z-A com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    functions.orderProductsByName('az')
    functions.orderProductsByName('za')
  })
})

describe('CT-009 - Ordenar produtos por preço (menor para maior e maior para menor)', () => {
  it('deve ordenar os produtos por preço (menor para maior e maior para menor) com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    functions.orderProductsByPrice('lohi')
    functions.orderProductsByPrice('hilo')
  })
})

describe('CT-010 - Acessar página de detalhes do produto', () => {
  it('deve acessar a página de detalhes do produto com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    functions.accessProductDetailsPage(products.onesie)
    cy.get(buttons.backToProductsButton).click()
    functions.accessProductDetailsPage(products.bikeLight)
  })
})

describe('CT-011 - Adicionar e remover produtos do carrinho na página de detalhes do produto', () => {
  it('deve adicionar e remover produtos do carrinho na página de detalhes do produto com sucesso', () => {
    functions.login(config.standardUser, config.standardPassword)
    functions.addAndRemoveProductFromCart(products.backpack)
    functions.addAndRemoveProductFromCart(products.bikeLight)
    functions.addAndRemoveProductFromCart(products.boltTShirt)
    functions.addAndRemoveProductFromCart(products.fleeceJacket)
    functions.addAndRemoveProductFromCart(products.onesie)
    functions.addAndRemoveProductFromCart(products.allTheThingsTShirt)
  })
})

describe('CT-012 - Validar carregamento de produtos com scroll infinito', () => {
  it('deve aguardar um segundo e carregar novos produtos ao rolar a página', () => {
    functions.login(config.standardUser, config.standardPassword)
    cy.get(buttons.burgerMenuButton).click()
    cy.get(buttons.dinamicCatalogSidebarLink).click()
    cy.get(buttons.dinamicCatalogLazyLoadLink).click()

    let i = 0
    while (i <= 5) {
      cy.wait(1000)
      cy.scrollTo('bottom')
      i++
    }
  })
})