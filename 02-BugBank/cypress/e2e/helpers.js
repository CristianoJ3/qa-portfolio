export const config = {
    standardDomain: 'https://bugbank.netlify.app/',
    standardPassword: 'Teste@123',
    alternativePassword: 'Abobora@234',
    successfulRegistrationMessage: /A conta \d+-\d+ foi criada com sucesso/,
    invalidEmailFormatMessage: 'Formato inválido',
    passwordMismatchMessage: 'As senhas não são iguais.',
    emptyNameFieldMessage: 'Nome não pode ser vazio.'
}

export const selectors = {
    email: '[name="email"]',
    name: '[name="name"]',
    password: '[name="password"]',
    passwordConfirmation: '[name="passwordConfirmation"]',
    toggleAddBalance: '#toggleAddBalance',
    registerButton: 'button'
}

const register = (email, nome, password) => {
    cy.visit(config.standardDomain)
    cy.contains(selectors.registerButton, 'Registrar').click()
    cy.get(selectors.email).last().type(email)
    cy.get(selectors.name).type(nome)
    cy.get(selectors.password).last().type(password)
    cy.get(selectors.passwordConfirmation).type(password).should('have.value', password)
    cy.get(selectors.toggleAddBalance).click()
    cy.contains(selectors.registerButton, 'Cadastrar').click()
}

const login = (username, password) => {
    cy.visit(config.standardDomain)
    cy.get(selectors.email).first().type(username)
    cy.get(selectors.password).first().type(password)
    cy.contains(selectors.registerButton, "Acessar").click()
}

export const functions = {
    register,
    login
}