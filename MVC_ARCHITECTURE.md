# Arquitetura MVC - Nexus Edu Inclusivo

Este projeto utiliza o padrão **MVC (Model-View-Controller)** adaptado para o ecossistema Angular moderno. A separação de responsabilidades permite um código mais testável, escalável e de fácil manutenção.

## Camadas da Arquitetura

### 1. Model (Camada de Dados e Lógica)
No Angular, o **Model** é composto por duas partes fundamentais:
- **Interfaces/Tipos:** Definem a estrutura dos dados (contratos). 
    - *Localização:* `src/app/domains/[domínio]/models/`
- **Services:** Gerenciam o estado (utilizando Signals) e a lógica de negócio pesada, como cálculos e integração com APIs. O Model é o "cérebro" da aplicação e não conhece a interface do usuário.
    - *Localização:* `src/app/domains/[domínio]/services/`

### 2. View (Camada de Apresentação)
A **View** é responsável exclusivamente pela exibição dos dados ao usuário final e pela captura de eventos (cliques, inputs).
- **Templates (HTML):** Define a estrutura visual.
- **Styles (SCSS):** Define a aparência e o design.
    - *Localização:* Arquivos `.html` e `.scss` nos diretórios de componentes.

### 3. Controller (Intermediador)
O **Controller** no Angular é a classe do **Componente** TypeScript. Ele atua como uma ponte entre o Model e a View.
- **Responsabilidades:**
    - Injetar serviços (Models).
    - Expor dados dos serviços para o template.
    - Capturar ações da View (ex: clique no botão) e delegar ao serviço apropriado.
    - Gerenciar estados efêmeros da UI (ex: se um modal está aberto ou não).
    - *Localização:* Arquivos `.ts` nos diretórios de componentes.

## Fluxo de Trabalho
1. O usuário interage com a **View** (ex: digita em um campo de busca).
2. O **Controller** captura o evento e atualiza um sinal ou chama um método no **Model** (Service).
3. O **Model** processa a informação (ex: filtra uma lista).
4. Como o **Controller** está observando o Model (via Signals), a **View** é automaticamente notificada e se atualiza.

## Referência Técnica
Esta implementação baseia-se nos princípios descritos no artigo [MVC Framework in AngularJS](https://www.geeksforgeeks.org/angular-js/describe-the-mvc-framework-in-angular/) da GeeksforGeeks, atualizados para as melhores práticas do Angular (v17+).
