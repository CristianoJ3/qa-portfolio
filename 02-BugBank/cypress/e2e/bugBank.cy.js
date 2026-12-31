import {
  config,
  selectors,
  functions
} from './helpers.js'

describe('CT-001 - Cadastrar novo usuário com email válido', () => {
  it('deve realizar o cadastro com sucesso', () => {
    functions.register('firstTest@example.com', 'Maria', config.standardPassword, config.standardPassword)
    cy.contains(config.successfulRegistrationMessage).should('be.visible')
  })
})

describe('CT-002 - Cadastrar novo usuário com email previamente cadastrado', () => {
  it('não deve permitir o cadastro com email já existente', () => {
    functions.register('firstTest@example.com', 'Amanda', config.alternativePassword, config.alternativePassword)
    cy.contains(config.successfulRegistrationMessage).should('not.exist')
  })
})

describe('CT-003 - Cadastrar novo usuário utilizando senha diferente na confirmação de senha', () => {
  it('não deve permitir o cadastro com senha diferente na confirmação de senha', () => {
    functions.register('secondTest@example.com', 'Joana', config.standardPassword, 'Diferente@123')
    cy.contains(config.passwordMismatchMessage).should('be.visible')
  })
})

describe('CT-004 - Cadastrar novo usuário utilizando um e-mail em formato inválido', () => {
  it('não deve permitir o cadastro com email em formato inválido', () => {
    functions.register('thirdTest@example', 'Carlos', config.standardPassword, config.standardPassword)
    cy.contains(config.invalidEmailFormatMessage).should('be.visible')
  })
})

describe('CT-005 - Cadastrar novo usuário com campo nome vazio', () => {
  it('não deve permitir o cadastro com nome vazio', () => {
    functions.register('fourthTest@example.com', '', config.standardPassword, config.standardPassword)
    cy.contains(config.emptyNameFieldMessage).should('be.visible')
  })
})

describe('CT-006 - Login bem-sucedido', () => {
  it('deve realizar o login com credenciais válidas', () => {
    functions.register('firstTest@example.com', 'Maria', config.standardPassword, config.standardPassword)
    functions.login('firstTest@example.com', config.standardPassword)
    cy.url().should('include', '/home')
  })
})

describe('CT-007 - Login com senha em branco', () => {
  it('não deve permitir o login com senha em branco', () => {
    functions.register('firstTest@example.com', 'Maria', config.standardPassword, config.standardPassword)
    functions.login('firstTest@example.com', '')
    cy.contains(config.invalidPasswordMessage).should('be.visible')
  })
})