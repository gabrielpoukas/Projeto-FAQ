const faqData = [

    {
        pergunta: "O que é DOM Manipulation?",
        resposta: "É o processo de usar JavaScript para criar, modificar ou remover elementos na estrutura HTML da sua página web."
    },
    {
        pergunta: "Por que usamos 'const' em vez de 'var'?",
        resposta: "Usamos 'const' e 'let' para melhor gerenciamento de escopo. 'const' é preferido para variáveis que não serão reatribuídas."
    },
    {
        pergunta: "O que é o conceito Mobile-First?",
        resposta: "É uma metodologia de design onde você desenvolve primeiro para telas pequenas (celulares) e depois, usa Media Queries para adaptar o layout para telas maiores (desktops)."
    },
    {
        pergunta: "Como o CSS lida com a abertura do acordeon?",
        resposta: "O CSS usa a propriedade 'max-height: 0' para esconder a resposta e 'max-height: 200px' (na classe .ativo) para fazê-la deslizar para baixo com uma transição suave."
    }


]

window.onload = function() { 

    
    const faqContainer = document.querySelector('#faq-container');

   
    function fecharOutrosItens(itemAtual) {
        const todosItens = document.querySelectorAll('.faq-item');
        
        todosItens.forEach(item => {
            if (item !== itemAtual) {
                const resposta = item.querySelector('.faq-resposta');
                resposta.classList.remove('ativo');
            }
        });
    }

    
    function setupEventListeners() {
        
        faqContainer.addEventListener('click', (e) => { 
            
           
            if (e.target.classList.contains('faq-pergunta')) {
                
                const itemClicado = e.target.parentElement; 
                const resposta = itemClicado.querySelector('.faq-resposta');
                
               
                resposta.classList.toggle('ativo'); 
                
                fecharOutrosItens(itemClicado);
            }
        });
    }


    function carregarFAQ() {
        
        faqData.forEach((item) => {
            
            const faqItem = document.createElement ('div');
            faqItem.classList.add('faq-item');
            
            faqItem.innerHTML = `
                <button class="faq-pergunta">${item.pergunta}</button>
                <div class="faq-resposta">
                    ${item.resposta}
                </div>
            `;
            
            faqContainer.appendChild(faqItem);
        });
    }

    
    carregarFAQ(); 
    setupEventListeners(); 

};