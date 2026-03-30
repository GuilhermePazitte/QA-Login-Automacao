describe('Teste de Login', () => {
  it('Login com Sucesso', () => {
    cy.visit('/login')
    cy.get('[data-testid="email"]').type('teste@teste.com')
    cy.get('[data-testid="senha"]').type('12345')
    cy.get('[data-testid="entrar"]').click()
    cy.url().should('include','/home')
  })
  it('Login com Erro', () => {
    cy.visit('/login')
    cy.get('[data-testid="email"]').type('erro@teste.com')
    cy.get('[data-testid="senha"]').type('12345')
    cy.get('[data-testid="entrar"]').click()
    cy.contains('Email e/ou senha inválidos').should('be.visible')
  })
})
