# Desafio 2: Formulário com Validação

Página de inscrição no Programa Trilhas, feita em dupla com HTML, CSS e JavaScript a partir do [design no Figma](https://www.figma.com/design/yB542xs89s1TMdcqXYNjSJ/Desafio-2---Trilhas-3--Copy-?node-id=0-1).

## Como rodar

Não precisa instalar nada: abra o `index.html` no navegador ou use a extensão Live Server do VS Code.

## Estrutura

```
Desafio2Trilhas/
├── index.html          # estrutura da página
├── assets/
│   ├── icons/          # ícones exportados do Figma
│   └── images/         # ilustração e logo exportados do Figma
└── css/
    ├── base.css        # variáveis do Figma, reset e tipografia
    ├── layout.css      # colunas, cabeçalho, painel e responsividade
    └── components.css  # checkbox e botões
```

Nos próximos passos entram `css/form.css` (campos do formulário) e `js/validacao.js` (validação).

## Divisão do trabalho

| Quem     | Responsável por                                                                   |
| -------- | --------------------------------------------------------------------------------- |
| Pessoa A | Estrutura, layout, painel, checkbox e botões. Validação de CPF e Telefone.        |
| Pessoa B | Campos do formulário e estados de erro. Validação de Data de nascimento e E-mail. |

## Convenções

- Classes em português, no padrão BEM: `bloco__elemento--modificador`.
- Cores, espaçamentos e fontes vêm das variáveis de `css/base.css`. Evite valores soltos.
- Commits seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `feat:`, `fix:`, `docs:`, `chore:`...
- Cada pessoa trabalha numa branch e abre Pull Request para a `main`.

## Dupla

- _Lucas_ ([@lucasA51](https://github.com/lucasA51))
- _Rafaella_ ([@R4FF4ELL4SM](https://github.com/R4FF4ELL4SM))
