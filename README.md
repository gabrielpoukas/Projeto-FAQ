
❓ Acordeon Interativo (Seção FAQ)

📝 Descrição do Projeto

Este é um componente web que simula uma seção de Perguntas Frequentes (FAQ) totalmente funcional, onde o usuário clica em uma pergunta e a resposta aparece com um efeito de deslizar (toggle).

O projeto foi um exercício fundamental para dominar a criação dinâmica de HTML e o gerenciamento de eventos de forma eficiente (Event Delegation) no JavaScript.

✨ Tecnologias Utilizadas

Tecnologia	Função Principal
HTML5 (Semântico)	Estrutura limpa, utilizando <footer> e <blockquote> (sem 'divitis').
CSS3	Layout Mobile-First, Flexbox e a transição max-height para criar o efeito suave de abertura/fechamento.
JavaScript (ES6+)	Lógica de dados, renderização e controle de classes.

⚙️ Habilidades e Conceitos Dominados

Este projeto exigiu a combinação de diversas técnicas avançadas do JavaScript:

    Estrutura de Dados: Uso de Array de Objetos (const faqData) para armazenar o catálogo de perguntas e respostas de forma organizada.

    Criação Dinâmica do DOM: Utilização de createElement e .innerHTML em um loop (forEach) para construir toda a estrutura de perguntas diretamente no JS.

    Event Delegation: Otimização de desempenho ao adicionar um único addEventListener ao elemento pai (#faq-container) para gerenciar o clique em todos os botões de perguntas.

    Manipulação de Classes: Uso de .classList.toggle('ativo') para alternar o estado de visibilidade da resposta. O CSS é responsável por animar a transição (max-height).

    Escopo e Ordem de Execução: Estruturação de todo o código dentro do window.onload para garantir que as funções só sejam executadas após o carregamento completo do HTML.
