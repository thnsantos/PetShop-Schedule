# PetShop Schedule

Interface web para visualizar e organizar atendimentos de um pet shop por período do dia.

Neste estágio do projeto, a aplicação apresenta uma agenda com agendamentos de exemplo, permite remover itens da página e inclui um formulário para criar novos agendamentos na seção correspondente ao horário escolhido.

## Funcionalidades atuais

- Agenda separada entre Manhã, Tarde e Noite.
- Campo de data configurado com a data atual.
- Exibição de horário, pet, tutor e serviço.
- Remoção temporária de agendamentos por sessão.
- Modal para criação de novos agendamentos.
- Distribuição automática do novo agendamento pelo horário informado.
- Layout responsivo para desktop e celular.
- Estados visuais de hover e focus nos controles.

Os dados são demonstrativos e não são armazenados em banco de dados. Ao recarregar a página, os agendamentos e alterações voltam ao estado definido no HTML.

## Tecnologias

- HTML5 para estrutura semântica.
- CSS3 para layout, responsividade e estados visuais.
- JavaScript para interação e criação dinâmica de agendamentos.
- Webpack 5 para empacotamento e execução do projeto.
- Babel para compatibilidade de JavaScript.
- HTML Webpack Plugin para geração do HTML em `dist`.
- Copy Webpack Plugin para copiar as imagens para `dist`.
- CSS Loader e Style Loader para processar os estilos.
- `dialog` nativo para o formulário de agendamento.

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento no PowerShell:

```bash
npm.cmd run dev
```

Acesse:

```text
http://localhost:8080
```

Para gerar os arquivos finais:

```bash
npm.cmd run build
```

O resultado será criado na pasta `dist`.

Para reconstruir o projeto automaticamente durante alterações:

```bash
npm.cmd run watch
```

## Estrutura do projeto

```text
src/
├── assets/                 Imagens e ícones
├── scripts/
│   ├── appointments.js     Remoção e criação de agendamentos
│   └── date.picker.js      Configuração da data atual
├── styles/
│   ├── global.css          Variáveis, reset e estilos globais
│   ├── nav.css             Estilos da área da logo
│   └── style.css           Layout da agenda e do formulário
├── index.html              Estrutura da aplicação
└── index.js                Entrada JavaScript e imports

dist/                       Arquivos gerados pelo Webpack
webpack.config.js           Configuração de build e servidor
package.json                Dependências e scripts do projeto
```

## Forma de estudo utilizada

O projeto foi desenvolvido em etapas pequenas e verificadas antes de avançar para a próxima funcionalidade.

1. Configuração do ambiente e da ferramenta de build.
2. Estrutura semântica da página.
3. Organização visual por cabeçalho e períodos.
4. Estilização dos cartões, campos, botões e estados de interação.
5. Separação da lógica em arquivos JavaScript por responsabilidade.
6. Implementação de exemplos estáticos antes de persistência de dados.
7. Criação e remoção de agendamentos na interface.
8. Revisão responsiva e validação da build.
