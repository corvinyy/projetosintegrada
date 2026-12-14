# 🌐 Site Institucional - Projetos Consultoria Integrada (PCI)

Este repositório contém o código-fonte do site institucional da **Projetos Consultoria Integrada (PCI)**, uma empresa júnior comprometida com a excelência em consultoria e soluções integradas para empresas e organizações.


### Desenvolvedores
- **👤💻 [corvinyy (Lorena Araujo)](https://github.com/corvinyy)**
- **👤💻 [Luis Moura](https://github.com/luismoura-10)**

*MODELO ATUAL*
![Preview of the current progress](./assets/imgs/previews/pv4.png)

`projeto desenvolvido para a Projetos Consultoria Integrada`

### 📁 Estrutura do Projeto

```bash

PCI-SITE/
├── assets/ # Imagens, ícones e logos
│ ├── icons/
│ ├── img/
│ └── logos/
├── css/
│ └── style.css # Estilos do site
├── js/
│ └── script.js # Scripts JS do site
├── pages/ # Páginas internas do site (URLs limpas, sem .html)
│ ├── sobre/index.html # /pages/sobre/
│ ├── servicos/index.html # /pages/servicos/
│ ├── map-processos/index.html # /pages/map-processos/
│ ├── arquitetura/index.html # /pages/arquitetura/
│ ├── parceiros/index.html # /pages/parceiros/
│ ├── cases/index.html # /pages/cases/
│ ├── negocios/index.html # /pages/negocios/
│ ├── marketing/index.html # /pages/marketing/
│ ├── fastconsulting/index.html # /pages/fastconsulting/
│ └── *.html # stubs de redirecionamento das antigas URLs .html
├── index.html # Página inicial (/)
├── sitemap.xml # Mapa do site para SEO
├── robots.txt # Diretivas para crawlers
└── CNAME
└── README.md
```

## 🛠️ Tecnologias utilizadas

<img 
    align="left" 
    alt="HTML"
    title="HTML" 
    width="30px" 
    style="padding-right: 10px;" 
    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" 
/>
<img 
    align="left" 
    alt="CSS" 
    title="CSS"
    width="30px" 
    style="padding-right: 10px;" 
    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" 
/>
<img 
    align="left" 
    alt="JavaScript" 
    title="JavaScript"
    width="30px" 
    style="padding-right: 10px;" 
    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" 
/>
<img 
    align="left" 
    alt="JavaScript" 
    title="JavaScript"
    width="30px" 
    style="padding-right: 10px;" 
    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg" 
/>
<img 
    align="left" 
    alt="JavaScript" 
    title="JavaScript"
    width="30px" 
    style="padding-right: 10px;" 
    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/trello/trello-original.svg" 
/>

<br></br>
---

### 🧩 Páginas

- Início: Apresentação da empresa e navegação principal
- Sobre Nós: Informações sobre a história e MVV
- Serviços:
    ○ Consultoria: Lista de soluções de consultorias;
    ○ Arquitetura: Lista de soluções de arquitetura.
- Parceiros: Lista de parceiros da PCI
- Cases: Cases de sucesso e depoimentos
- Faça parte da PCI: processo seletivo

---
### 💡 CURIOSIDADES
- Site totalmente responsivo
- Botão de Whatsapp conectado ao contato da empresa com mensagem automática
- Botão para voltar ao topo da página
- Modo noturno
- Formulário de contato que abre o WhatsApp ou o e-mail
- Botão de cartela de serviços
- Localizaçção da empresa  no Google Maps 

---

### 🚀 Como Rodar o Projeto Localmente

Como o site é 100% front-end (HTML, CSS e JS), não há necessidade de servidor backend.
Você pode abrir o projeto localmente de maneira bem simples:

**1. Faça o clone do repositório** 

```bash
https://github.com/corvinyy/projetosintegrada.git
```

**2. Acesse a pasta do projeto**  

```bash
cd projetosintegrada
```

**3. Dê duplo clique no arquivo ``index.html`` ou utilize a extensão ``Live Server`` no VSCode**

---

### 🆕 Atualizações de dezembro/2026

Resumo do que mudou, para quem for mexer no site depois:

**Arquivos novos**
- `css/identidade.css`: identidade visual da PCI (anéis do logo como marca d'água, barras inclinadas nos títulos, degradê vinho → vermelho). É carregado por `dark.css`, então vale para todas as páginas.
- `css/refinamento.css`: acabamento compartilhado (cartões, faixas, chamada final, formulário de contato). Usado pela home e por Sobre, Serviços, Arquitetura, Cases, Parceiros, Faça parte, Privacidade e 404.
- `css/dark.css` + `js/theme.js`: modo noturno. O botão de lua/sol é criado pelo `theme.js` no topo de todas as páginas e a escolha fica salva no navegador.
- `js/tracking.js`: registra um evento `contato` a cada clique em WhatsApp, telefone, e-mail ou formulário. Para ver num painel, cole o ID do Google Analytics 4 (`G-...`) na variável `GA4_ID`.
- `pages/faca-parte/`: página do processo seletivo. Quando o PS abrir, troque o bloco marcado com `data-ps-status` pelas datas e pelo link de inscrição.
- `pages/privacidade/`: rascunho da Política de Privacidade. Está com `noindex` e sem link no site até ser revisado; depois de aprovado, tire o `noindex` e coloque o link no rodapé (`js/footer.js`).
- `404.html`: página de erro com a cara da PCI.
- `assets/og-pci.jpg`, `assets/favicon-32.png`, `assets/apple-touch-icon.png`: imagem de prévia de links e ícones.

**Para lembrar**
- Toda página deve carregar, no fim do `<head>`: `/css/refinamento.css` (quando usar o visual institucional), `/css/dark.css`, `/js/theme.js` e `/js/tracking.js`.
- O número de WhatsApp aparece em vários arquivos (`556181054222`). Quando a PCI tiver o número comercial, troque em todos (busque por `556181054222`).
- As páginas `pages/negocios/` e `pages/marketing/` ainda são cópias da de Mapeamento: estão com `noindex`, fora do sitemap e fora do menu até ganharem conteúdo próprio.
- O "27 anos" da home é calculado sozinho em `js/script.js`; o ano do rodapé também.

---

### 📫 Contato

- 🌐 Site: https://projetosintegrada.com.br/
- 📞 Telefone: (61) 8105-4222
- 📧 E-mail: negocios@projetosintegrada.com.br
- 📍 Localização: SEPN 707/907, Ceub - Asa Norte, Bloco 2, Sala 2311 CEP: 70790-075

---

### 🔹 ICONS - CRÉDITOS

<div> 
    Icons feitos por
    <a href="https://www.flaticon.com/br/autores/pod-gladiator" title="POD Gladiator"> POD Gladiator </a>  
    e <a href="https://www.flaticon.com/br/autores/ilham-fitrotul-hayat" title="Ilham Fitrotul Hayat"> Ilham Fitrotul Hayat </a>do <a href="https://www.flaticon.com/br/" title="Flaticon">www.flaticon.com</a>
</div>

---
### 📝 Licença

``Este projeto é de uso institucional da Projetos Consultoria Integrada. Direitos reservados © 2026.``
