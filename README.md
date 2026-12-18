# Desafio 2: Formulário de Inscrição com Validação

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)

Página de inscrição no **Programa Trilhas**, desenvolvida em dupla na Trilha de Desenvolvimento Front-end. O layout foi reproduzido a partir de um [design no Figma](https://www.figma.com/design/yB542xs89s1TMdcqXYNjSJ/Desafio-2---Trilhas-3--Copy-?node-id=0-1), e o formulário valida cada campo antes de permitir o envio.

### 🔗 Acesse: **[lucasa51.github.io/Desafio2Trilhas](https://lucasa51.github.io/Desafio2Trilhas/)**

![Página do formulário de inscrição](assets/images/preview.jpg)

---

## Objetivo

Transformar um layout do Figma em uma página funcional, responsiva e acessível, praticando:

- HTML semântico e formulários acessíveis;
- CSS organizado com variáveis e a metodologia BEM;
- validação de formulários com JavaScript;
- trabalho em dupla com Git e GitHub (branches, pull requests e Conventional Commits).

## Funcionalidades

- **Layout em duas colunas** (formulário e painel ilustrado) que se adapta a tablets e celulares.
- **Máscaras de digitação** para data de nascimento (`dd/mm/aaaa`), CPF (`000.000.000-00`) e telefone (`(00) 00000-0000`).
- **Validação de cada campo:**
  - **Nome:** obrigatório.
  - **Data de nascimento:** formato, existência da data (inclusive anos bissextos) e data no futuro.
  - **CPF:** 11 dígitos, sequências repetidas e cálculo dos dois dígitos verificadores.
  - **Gênero:** obrigatório.
  - **E-mail:** formato válido.
  - **Telefone:** 10 ou 11 números com DDD.
- **Mensagens de erro** exibidas abaixo de cada campo e ligadas a ele por `aria-describedby` e `aria-invalid`. Os erros aparecem ao sair do campo e somem enquanto a pessoa corrige.
- **Envio bloqueado** se houver erro, com foco levado para o primeiro campo inválido.
- **Seletor de calendário** ao clicar no campo de data.
- **Navegação pelo teclado**: as setas ↑ e ↓ movem o foco entre os campos.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica (`main`, `form`, `fieldset`, `legend`, `aside`) e atributos de acessibilidade. |
| **CSS3** | Variáveis do design, Flexbox, media queries e classes no padrão BEM. |
| **JavaScript** | Máscaras, regras de validação, mensagens de erro e navegação por teclado. |
| **Figma** | Referência visual e exportação dos ícones e ilustrações. |
| **Git e GitHub** | Versionamento, branches por tarefa e pull requests para a `main`. |

## Como executar

Não é preciso instalar nada.

```bash
git clone https://github.com/lucasA51/Desafio2Trilhas.git
cd Desafio2Trilhas
```

Depois, abra o `index.html` no navegador ou use a extensão **Live Server** do VS Code. Também dá para subir um servidor local:

```bash
python3 -m http.server 5500
```

e acessar `http://localhost:5500`.

## Estrutura

```text
Desafio2Trilhas/
├── index.html          # Estrutura da página e do formulário
├── assets/
│   ├── icons/          # Ícones exportados do Figma
│   └── images/         # Ilustração, logo do Figma e captura da página (preview.jpg)
├── css/
│   ├── base.css        # Variáveis do Figma, reset e tipografia
│   ├── layout.css      # Colunas, cabeçalho, painel, campos e responsividade
│   └── components.css  # Checkbox e botões
└── js/
    └── validacao.js    # Máscaras, validação e navegação por teclado
```

## Convenções

- Classes em português, no padrão BEM: `bloco__elemento--modificador`.
- Cores, espaçamentos e fontes vêm das variáveis de `css/base.css`.
- Commits seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `feat:`, `fix:`, `docs:`, `chore:`...
- Cada pessoa trabalha em uma branch e abre um pull request para a `main`.

## Dupla

- **Lucas** ([@lucasA51](https://github.com/lucasA51))
- **Rafaella** ([@R4FF4ELL4SM](https://github.com/R4FF4ELL4SM))

A divisão das tarefas pode ser acompanhada nos [pull requests](https://github.com/lucasA51/Desafio2Trilhas/pulls?q=is%3Apr) e no histórico de commits.
