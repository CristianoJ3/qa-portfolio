# Casos de Teste - SauceDemo

**Sistema:** SauceDemo

**Funcionalidade:** Autenticação, navegação e fluxo de compra

**Versão:** Atual

**Autor:** Cristiano Junior

**Última atualização:** 15/12/2026

---

## **CT-001** - Cenário: Realizar o login com sucesso.

### Pré-Requisito: 
- Estar na página de login.
 
### Passos:
1 - Informar um usuário válido;  
2 - Informar uma senha válida;  
3 - Clicar em "Login".

### Resultado esperado:
- Realizar o login com sucesso e acessar a página de produtos.

## **CT-002** - Cenário: Realizar o logout com sucesso.

### Pré-Requisito: 
- Estar autenticado no sistema e na página de produtos.

### Passos:
1 - Abrir o menu de navegação;  
2 - Clicar em "Logout".

### Resultado esperado:
- Realizar o logout com sucesso e retornar para a página de login.

## **CT-003** - Cenário: Adicionar produtos ao carrinho de compras e realizar a compra com sucesso.

### Pré-Requisito: 
- Estar autenticado no sistema e na página de produtos.

### Passos:
1 - Adicionar um ou mais produtos ao carrinho;  
2 - Acessar o carrinho;  
3 - Preencher os campos: nome, sobrenome, código postal;  
4 - Prosseguir para a página com os dados gerais do pedido;  
5 - Finalizar a compra;  
6 - Gerar o pdf do pedido completo (opcional);  
7 - Retornar para a página de produtos.

### Resultado esperado:
- O sistema deve concluir o pedido e exibir a mensagem de confirmação da compra.

## **CT-004** - Cenário: Realizar o login com usuário inválido.

### Pré-Requisito: 
- O usuário informado não deve estar cadastrado no sistema.

### Passos:
1 - Informar um nome de usuário inválido;  
2 - Informar uma senha válida;  
3 - Clicar em "Login".

### Resultado esperado:
- Exibir uma mensagem de erro informando que o usuário e a senha não correspondem a uma conta válida.

## **CT-005** - Cenário: Realizar o login com senha inválida.

### Pré-Requisito: 
- O usuário informado deve estar cadastrado no sistema.

### Passos:
1 - Informar um nome de usuário válido;  
2 - Informar uma senha inválida;  
3 - Clicar em "Login".

### Resultado esperado:
- Exibir uma mensagem de erro informando que o usuário e a senha não correspondem a uma conta válida.

## **CT-006** - Cenário: Adicionar produtos ao carrinho.

### Pré-Requisito:
- O usuário deve estar autenticado no sistema.

### Passos:
1 - Adicionar os seis produtos ao carrinho;  
2 - Verificar o indicador do carrinho;  
3 - Acessar o carrinho;  
4 - Verificar se os seis produtos estão listados dentro do carrinho.

### Resultado esperado:
- O indicador do carrinho deve exibir a quantidade '6', indicando que os seis produtos foram adicionados com sucesso e os seis produtos adicionados devem estar listados corretamente dentro do carrinho.

## **CT-007** - Cenário: Remover produtos do carrinho.

### Pré-Requisitos:
- O usuário deve estar autenticado no sistema.
- Os seis produtos devem estar disponíveis na página de produtos.

### Passos:
1 - Adicionar os seis produtos ao carrinho;  
2 - Acessar o carrinho;  
3 - Remover individualmente os seis produtos;  
4 - Verificar se não existem produtos listados no carrinho;  
5 - Verificar o indicador do carrinho.

### Resultado esperado:
- Todos os produtos devem ser removidos com sucesso;  
- O indicador do carrinho não deve ser exibido.

## **CT-008** - Cenário: Ordenar produtos de A-Z e Z-A.

### Pré-Requisitos:
- O usuário deve estar autenticado no sistema.
- Os seis produtos devem estar disponíveis na página de produtos.

### Passos:
1 - Na página de produtos, selecionar a opção de ordenação de A-Z;  
2 - Verificar se os produtos estão organizados em ordem alfabética crescente (A-Z);  
3 - Selecionar a opção de ordenação de Z-A;  
4 - Verificar se os produtos estão organizados em ordem alfabética decrescente (Z-A).

### Resultado esperado:
- Todos os produtos devem ser exibidos em ordem alfabética crescente (A-Z);  
- Todos os produtos devem ser exibidos em ordem alfabética decrescente (Z-A).

## **CT-009** - Cenário: Ordenar produtos por preço (menor para maior e maior para menor).

### Pré-Requisitos:
- O usuário deve estar autenticado no sistema.
- Os seis produtos devem estar disponíveis na página de produtos.

### Passos:
1 - Na página de produtos, selecionar a opção de ordenação de menor para maior (Low to High);  
2 - Verificar se os produtos estão organizados em ordem crescente de preço;  
3 - Selecionar a opção de ordenação de maior para menor (High to Low);  
4 - Verificar se os produtos estão organizados em ordem decrescente de preço.

### Resultado esperado:
- Todos os produtos devem ser exibidos em ordem crescente de preço (Low to High);  
- Todos os produtos devem ser exibidos em ordem decrescente de preço (High to Low).

## **CT-010** - Cenário: Acessar página de detalhes do produto.

### Pré-Requisitos:
- O usuário deve estar autenticado no sistema.
- Os seis produtos devem estar disponíveis na página de produtos.

### Passos:
1 - Na página de produtos, clicar no nome de um dos produtos disponíveis;  
2 - Verificar se o sistema direciona para a página de detalhes do produto selecionado;  
3 - Verificar se o nome, a descrição e o preço do produto são exibidos corretamente.  

### Resultado esperado:
- O sistema deve apresentar a página de detalhes do produto selecionado;  
- O nome, a descrição e o preço devem corresponder ao produto selecionado.  

## **CT-011** - Cenário: Adicionar e remover produtos do carrinho na página de detalhes do produto.

### Pré-Requisitos:
- O usuário deve estar autenticado no sistema.
- Os seis produtos devem estar disponíveis na página de produtos.

### Passos:
1 - Clicar no nome de um dos produtos disponíveis e verificar o redirecionamento para a página de detalhes;  
2 - Adicionar o produto ao carrinho através da página de detalhes;  
3 - Verificar se o produto foi adicionado ao carrinho com sucesso;  
4 - Remover o produto do carrinho através da página de detalhes;  
5 - Verificar se o produto foi removido do carrinho com sucesso;  
6 - Retornar à página de produtos e repetir dos passos de 1 a 5 para cada produto.  

### Resultado esperado:
- O sistema deve permitir adicionar o produto ao carrinho através da página de detalhes;  
- O sistema deve permitir remover o produto do carrinho através da página de detalhes;  
- O indicador do carrinho deve ser atualizado corretamente após cada operação, exibindo a quantidade de produtos adicionados e desaparecendo após a remoção.  

## **CT-012** - Cenário: Validar carregamento de produtos com scroll infinito.

### Pré-Requisitos:
- O usuário deve estar autenticado no sistema.

### Passos:
1 - Abrir o menu de navegação;  
2 - Clicar em "Dynamic Catalog";  
3 - Clicar na opção "Lazy Load";  
4 - Aguardar um segundo e posicionar o scroll ao final da página;  
5 - Repetir a espera e a rolagem até completar seis execuções.

### Resultado esperado:
- O sistema deve carregar novos produtos automaticamente conforme a página é rolada, permitindo a continuidade do carregamento.
