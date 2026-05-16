# 📊 Calculadora de Notas de Alunos

Uma aplicação web moderna e interativa para calcular médias, situações de alunos e gerar resumos de turmas. Desenvolvida com React, TypeScript e Vite, oferecendo uma experiência de usuário fluida e responsiva.

## 🎯 Objetivo

Este projeto é um sistema educacional que permite:
- ➕ Adicionar alunos com suas notas
- 📈 Calcular automaticamente as médias
- ✅ Determinar situação (Aprovado, Recuperação, Reprovado)
- 📊 Visualizar resumo da turma com estatísticas
- 📱 Interface responsiva e intuitiva

## 🛠️ Tecnologias Utilizadas

### Frontend
| Tecnologia | Descrição | Versão |
|-----------|-----------|---------|
| **React** | Biblioteca para construção de UI | latest |
| **TypeScript** | Tipagem estática para JavaScript | latest |
| **Vite** | Build tool e dev server ultra-rápido | latest |
| **CSS3** | Estilização e design responsivo | Nativo |

### Ferramentas de Qualidade
| Ferramenta | Descrição |
|-----------|-----------|
| **ESLint** | Linter para garantir qualidade do código |
| **TypeScript ESLint** | Plugins para linting com TypeScript |
| **React Refresh** | Hot module replacement para React |

### UI & Ícones
| Biblioteca | Descrição |
|-----------|-----------|
| **lucide-react** | Ícones modernos e escaláveis |

## 📋 Composição do Projeto

```
TypeScript: 75%
CSS: 21.8%
HTML: 3.2%
```

## 🚀 Como Executar

### Pré-requisitos
- **Node.js** 16+ ou superior
- **npm** ou **yarn**

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/AnnaVihm/calculadora-notas-alunos.git
cd calculadora-notas-alunos
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

### Desenvolvimento

Inicie o servidor de desenvolvimento com hot reload:
```bash
npm run dev
# ou
yarn dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção

Crie uma build otimizada:
```bash
npm run build
# ou
yarn build
```

Os arquivos otimizados estarão na pasta `dist/`

### Preview da Build

Visualize a build de produção localmente:
```bash
npm run preview
# ou
yarn preview
```

### Linting

Verifique a qualidade do código:
```bash
npm run lint
# ou
yarn lint
```

## 📁 Estrutura do Projeto

```
calculadora-notas-alunos/
├── src/
│   ├── components/       # Componentes React
│   ├── data/            # Dados iniciais
│   ├── types/           # Tipos TypeScript
│   ├── App.tsx          # Componente principal
│   ├── main.tsx         # Ponto de entrada
│   └── styles.css       # Estilos globais
├── index.html           # HTML principal
├── vite.config.ts       # Configuração Vite
├── tsconfig.json        # Configuração TypeScript
├── package.json         # Dependências do projeto
└── README.md            # Este arquivo
```

## 🎨 Funcionalidades Principais

### 1. **Formulário de Adição de Alunos**
- Entrada de nome do aluno
- Entrada de 3 notas (simulando bimestres)
- Validação de dados
- Botão para adicionar à turma

### 2. **Tabela de Alunos**
- Exibição de todos os alunos cadastrados
- Média calculada automaticamente
- Status codificado por cor:
  - 🟢 **Aprovado** (média ≥ 7)
  - 🟡 **Recuperação** (média 5-6.9)
  - 🔴 **Reprovado** (média < 5)

### 3. **Resumo da Turma**
- Total de alunos
- Quantidade de aprovados
- Quantidade em recuperação
- Quantidade de reprovados

## 📝 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Compila TypeScript e cria build Vite |
| `npm run lint` | Executa ESLint para verificar qualidade |
| `npm run preview` | Visualiza a build de produção |

## 🔧 Configuração Recomendada para IDE

### VS Code
1. Instale as extensões:
   - [ES7+ React/Redux/React-Native snippets](https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets)
   - [TypeScript Vue Plugin](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
   - [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

2. Configure `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

## 📚 Notas de Desenvolvimento

Este projeto contém **problemas intencionais** para prática de:
- Identificação e correção de bugs
- Refatoração de código
- Melhoria de performance
- Aplicação de boas práticas

## 🤝 Contribuindo

Sinta-se livre para:
- Reportar bugs
- Sugerir melhorias
- Fazer correções
- Adicionar novas funcionalidades

## 📄 Licença

Este projeto está disponível sob a [MIT License](LICENSE).

## 👤 Autor

Desenvolvido por **AnnaVihm**

---

**Última atualização:** 16 de maio de 2026
