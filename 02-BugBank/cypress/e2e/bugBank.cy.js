import {
  config,
  selectors,
  functions
} from './helpers.js'

describe('CT-001 - Cadastrar novo usuário com email válido', () => {
  it('deve realizar o cadastro com sucesso', () => {
    cy.visit(config.standardDomain)
    cy.contains(selectors.registerButton, 'Registrar').click()
    cy.get(selectors.email).last().type('firstTest@example.com')
    cy.get(selectors.name).type('Maria')
    cy.get(selectors.password).last().type(config.standardPassword)
    cy.get(selectors.passwordConfirmation).type(config.standardPassword)
    cy.get(selectors.toggleAddBalance).click()
    cy.contains(selectors.registerButton, 'Cadastrar').click()
    cy.contains(config.successfulRegistrationMessage).should('be.visible')
  })
})

describe('CT-002 - Cadastrar novo usuário com email previamente cadastrado', () => {
  it('não deve permitir o cadastro com email já existente', () => {
    cy.visit(config.standardDomain)
    cy.contains(selectors.registerButton, 'Registrar').click()
    cy.get(selectors.email).last().type('firstTest@example.com')
    cy.get(selectors.name).type('Amanda')
    cy.get(selectors.password).last().type(config.alternativePassword)
    cy.get(selectors.passwordConfirmation).type(config.alternativePassword)
    cy.get(selectors.toggleAddBalance).click()
    cy.contains(selectors.registerButton, 'Cadastrar').click()
    cy.contains(config.successfulRegistrationMessage).should('not.exist')
  })
})

describe('CT-003 - Cadastrar novo usuário utilizando senha diferente na confirmação de senha', () => {
  it('não deve permitir o cadastro com senha diferente na confirmação de senha', () => {
    cy.visit(config.standardDomain)
    cy.contains(selectors.registerButton, 'Registrar').click()
    cy.get(selectors.email).last().type('secondTest@example.com')
    cy.get(selectors.name).type('Joana')
    cy.get(selectors.password).last().type(config.standardPassword)
    cy.get(selectors.passwordConfirmation).type('Diferente@123')
    cy.get(selectors.toggleAddBalance).click()
    cy.contains(selectors.registerButton, 'Cadastrar').click()
    cy.contains(config.passwordMismatchMessage).should('be.visible')
  })
})

describe('CT-004 - Cadastrar novo usuário utilizando um e-mail em formato inválido', () => {
  it('não deve permitir o cadastro com email em formato inválido', () => {
    cy.visit(config.standardDomain)
    cy.contains(selectors.registerButton, 'Registrar').click()
    cy.get(selectors.email).last().type('thirdTest@example')
    cy.get(selectors.name).type('Carlos')
    cy.get(selectors.password).last().type(config.standardPassword)
    cy.get(selectors.passwordConfirmation).type(config.standardPassword).should('have.value', config.standardPassword)
    cy.get(selectors.toggleAddBalance).click()
    cy.contains(selectors.registerButton, 'Cadastrar').click()
    cy.contains(config.invalidEmailFormatMessage).should('be.visible')
  })
})

describe('CT-005 - Cadastrar novo usuário com campo nome vazio', () => {
  it('não deve permitir o cadastro com nome vazio', () => {
    cy.visit(config.standardDomain)
    cy.contains(selectors.registerButton, 'Registrar').click()
    cy.get(selectors.email).last().type('fourthTest@example.com')
    cy.get(selectors.password).last().type(config.standardPassword)
    cy.get(selectors.passwordConfirmation).type(config.standardPassword).should('have.value', config.standardPassword)
    cy.get(selectors.toggleAddBalance).click()
    cy.contains(selectors.registerButton, 'Cadastrar').click()
    cy.contains(config.emptyNameFieldMessage).should('be.visible')
  })
})

describe('CT-006 - Login bem-sucedido', () => {
  it('deve realizar o login com credenciais válidas', () => {
    functions.register('firstTest@example.com', 'Maria', config.standardPassword)
    functions.login('firstTest@example.com', config.standardPassword)
    cy.url().should('include', '/home')
  })
})
