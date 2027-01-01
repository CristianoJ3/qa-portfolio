export const config = {
    standardDomain: 'https://bugbank.netlify.app/',
    standardPassword: 'Teste@123',
    alternativePassword: 'Abobora@234',
    successfulRegistrationMessage: /A conta \d+-\d+ foi criada com sucesso/,
    invalidEmailFormatMessage: 'Formato inválido',
    passwordMismatchMessage: 'As senhas não são iguais.',
    emptyNameFieldMessage: 'Nome não pode ser vazio.',
    invalidPasswordMessage: 'É campo obrigatório'
}

export const selectors = {
    email: '[name="email"]',
    name: '[name="name"]',
    password: '[name="password"]',
    passwordConfirmation: '[name="passwordConfirmation"]',
    toggleAddBalance: '#toggleAddBalance',
    registerButton: 'button'
}

const register = (email, nome, password, passwordConfirmation) => {
    cy.visit(config.standardDomain)
    cy.contains(selectors.registerButton, 'Registrar').click()
    cy.get(selectors.email).last().type(email)
    if (nome) {
        cy.get(selectors.name).type(nome)
    }
    else {
        cy.get(selectors.name).clear()
    }
    cy.get(selectors.password).last().type(password)
    cy.get(selectors.passwordConfirmation).type(passwordConfirmation)
    cy.get(selectors.toggleAddBalance).click()
    cy.contains(selectors.registerButton, 'Cadastrar').click()
}

const login = (username, password) => {
    cy.visit(config.standardDomain)

    if (username) {
        cy.get(selectors.email).first().type(username)
    } else {
        cy.get(selectors.email).first().clear()
    }
    
    if (password) {
        cy.get(selectors.password).first().type(password)
    } else {
        cy.get(selectors.password).first().clear()
    }
    
    cy.contains(selectors.registerButton, "Acessar").click()
}

export const functions = {
    register,
    login
}