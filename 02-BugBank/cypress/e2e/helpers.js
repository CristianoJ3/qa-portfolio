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