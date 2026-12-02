# ⚔️ QuestLife

<p align="center">
  <strong>Transforme suas tarefas em uma aventura.</strong>
</p>

<p align="center">
  Uma aplicação de produtividade gamificada que transforma tarefas, hábitos e rotinas em missões de RPG.
</p>

---

## 📖 Sobre o projeto

O **QuestLife** é uma aplicação web de produtividade gamificada desenvolvida para tornar a organização da rotina mais envolvente.

A proposta é transformar atividades do dia a dia em missões de RPG. Ao concluir tarefas, hábitos e atividades diárias, o jogador recebe recompensas, acumula experiência e evolui seu personagem.

O sistema combina elementos de produtividade com mecânicas de jogos, como:

- XP e níveis;
- pontos de vida (HP);
- moedas;
- sequências de atividades;
- loja e inventário;
- itens e efeitos especiais.

O projeto foi desenvolvido como uma aplicação acadêmica, utilizando Vue 3 e JavaScript.

## 🖼️ Screenshots

### Dashboard

Painel principal com informações sobre o jogador, progresso, inventário e missões ativas.

<p align="center">
  <img src="docs/dashboard.png" alt="Dashboard do QuestLife" width="900">
</p>

### Tarefas

Criação e gerenciamento de missões, incluindo subtarefas.

<p align="center">
  <img src="docs/tasks.png" alt="Tela de tarefas" width="900">
</p>

### Hábitos

Organização de atividades recorrentes e acompanhamento de sequências.

<p align="center">
  <img src="docs/habits.png" alt="Tela de hábitos" width="900">
</p>

### Diárias

Atividades programadas para dias específicos da semana.

<p align="center">
  <img src="docs/dailies.png" alt="Tela de diárias" width="900">
</p>

### Loja da Guilda

Compra de poções, relíquias e itens especiais utilizando moedas.

<p align="center">
  <img src="docs/shop1.png" alt="Loja da Guilda" width="900">
</p>

<p align="center">
  <img src="docs/shop2.png" alt="Itens da loja" width="900">
</p>

<p align="center">
  <img src="docs/shop3.png" alt="Itens especiais" width="900">
</p>

### Inventário

Visualização e utilização dos itens adquiridos.

<p align="center">
  <img src="docs/inventory.png" alt="Inventário do jogador" width="900">
</p>

### Login

Tela de acesso à aplicação.

<p align="center">
  <img src="docs/login.png" alt="Tela de login" width="900">
</p>

---

## ✨ Funcionalidades

### 🔐 Cadastro e autenticação

- Cadastro de usuários com e-mail e senha.
- Validação e confirmação de senha.
- Opção para mostrar ou ocultar a senha.
- Login e logout.
- Separação dos dados por conta.
- Mensagens diferentes para novos usuários e usuários que retornam.
- Presente inicial para novos aventureiros.

A autenticação é local e foi desenvolvida para fins acadêmicos e demonstrativos. A aplicação ainda não possui backend de autenticação.

### 🏠 Dashboard e jogador

O dashboard reúne as principais informações da jornada:

| Atributo | Descrição |
|---|---|
| Nível | Evolução do jogador |
| XP | Experiência acumulada |
| HP | Pontos de vida |
| Moedas | Utilizadas na loja |
| Inventário | Itens adquiridos |
| Efeitos | Proteções e bônus ativos |

### ✅ Tarefas

As tarefas representam missões com objetivos específicos.

O sistema permite:

- Criar, editar e excluir tarefas.
- Concluir missões.
- Dividir objetivos em subtarefas.
- Definir dificuldade.
- Visualizar recompensas.
- Filtrar atividades.

### 🔥 Hábitos

Os hábitos representam atividades recorrentes que ajudam a construir constância.

Funcionalidades:

- Cadastro, edição e exclusão.
- Configuração de frequência.
- Seleção de dias da semana.
- Registro de conclusão ou falha.
- Acompanhamento de sequências.
- Indicadores de progresso.
- Filtros.

### 📅 Diárias

As diárias são atividades programadas para dias específicos.

É possível:

- Criar e organizar atividades.
- Programar dias da semana.
- Definir dificuldade.
- Registrar conclusão ou falha.
- Acompanhar sequências.
- Identificar atividades programadas para o dia atual.
- Utilizar filtros.

### ⚔️ Sistema de dificuldade

As atividades possuem níveis de dificuldade que influenciam as recompensas e penalidades.

| Dificuldade | Recompensa | Risco |
|---|---|---|
| ⚪ Trivial | Baixa | Baixo |
| 🟢 Fácil | Baixa | Baixo |
| 🟡 Médio | Média | Médio |
| 🔴 Difícil | Alta | Alto |
| 🟣 Lendário | Muito alta | Muito alto |

Os valores de XP, moedas e dano variam conforme a dificuldade.

### 🎮 Gamificação

O sistema utiliza mecânicas de RPG para incentivar a continuidade das atividades:

- **XP:** experiência recebida ao concluir atividades.
- **Níveis:** evolução conforme a experiência acumulada.
- **HP:** pontos de vida que podem ser reduzidos por falhas.
- **Moedas:** recompensas utilizadas na loja.
- **Sequências:** acompanhamento da constância em hábitos e diárias.

### 🧪 Loja da Guilda

A loja permite utilizar moedas para adquirir itens.

A mercadora da Guilda é **Mippy**, personagem que acompanha o jogador durante as compras.

Entre os itens disponíveis estão:

- Poção de Vida.
- Poção de Vida Grande.
- Elixir Vital.
- Amuleto de Proteção.
- Elixir da Persistência.

### 🎒 Inventário e efeitos

Os itens comprados ficam armazenados no inventário.

O jogador pode:

- Visualizar os itens disponíveis.
- Utilizar poções.
- Ativar proteções.
- Escolher o alvo de itens especiais.
- Consultar efeitos ativos.
- Cancelar determinadas proteções.

O Amuleto de Proteção evita a penalidade de HP, enquanto o Elixir da Persistência protege a sequência de um hábito ou diária. Os dois itens podem ser utilizados em conjunto.

---

## 💾 Persistência de dados

O QuestLife utiliza o `localStorage` do navegador para armazenar os dados da aplicação.

Cada conta possui seus próprios dados, incluindo:

- Perfil do jogador.
- Tarefas.
- Hábitos.
- Diárias.
- Inventário.
- Efeitos ativos.
- Progresso e recompensas.

Essa abordagem permite manter os dados após atualizar ou fechar a página no mesmo navegador.

**Limitação:** os dados não são sincronizados entre dispositivos e não existe armazenamento em servidor. A autenticação também não substitui um sistema seguro de usuários em produção.

---

## 🎨 Interface

A identidade visual combina elementos de RPG, fantasia e produtividade.

A interface utiliza principalmente tons de azul-marinho, roxo, rosa e dourado.

Entre os elementos presentes estão:

- Sidebar recolhível.
- Cards de informações.
- Indicadores de HP e XP.
- Formulários e filtros.
- Modais.
- Mensagens de feedback.
- Inventário e loja.
- Componentes de ícones próprios.
- Adaptação para diferentes tamanhos de tela.

---

## 🧠 Organização do código

A aplicação utiliza componentes Vue e serviços separados para organizar a interface e as regras de negócio.

Fluxo geral:

```text
Interface
    ↓
Views e Components
    ↓
Services
    ↓
LocalStorage
```

### Estrutura do projeto

```text
QuestLife/
├── docs/
│   └── screenshots/
│
├── src/
│   ├── components/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── dailies/
│   │   ├── habits/
│   │   ├── shop/
│   │   └── tasks/
│   │
│   ├── data/
│   ├── router/
│   ├── services/
│   ├── views/
│   ├── __tests__/
│   ├── App.vue
│   ├── main.js
│   └── style.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### Serviços

A lógica da aplicação é distribuída entre serviços especializados, como:

| Serviço | Responsabilidade |
|---|---|
| `authService.js` | Cadastro, login e autenticação local |
| `storageService.js` | Operações de armazenamento |
| `habitService.js` | Gerenciamento de hábitos |
| `dailyService.js` | Gerenciamento de diárias |
| `taskService.js` | Gerenciamento de tarefas |
| `shopService.js` | Loja e compras |

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| Vue 3 | Interface baseada em componentes |
| JavaScript | Lógica da aplicação |
| Vite | Desenvolvimento e build |
| Vue Router | Navegação entre páginas |
| HTML5 | Estrutura |
| CSS3 | Estilização |
| Bootstrap 5 | Recursos de interface |
| LocalStorage | Persistência local |
| npm | Gerenciamento de dependências |
| Vitest | Testes automatizados |
| Git | Versionamento |
| GitHub | Repositório |

## 🚀 Como executar

### Pré-requisitos

- Node.js.
- npm.
- Git.

### 1. Clone o repositório

```bash
git clone https://github.com/mariaclaraferreira08/QuestLife.git
```

### 2. Entre na pasta

```bash
cd QuestLife
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm run dev
```

O Vite disponibilizará um endereço local, geralmente:

```text
http://localhost:5173
```

## 🧪 Testes

O projeto utiliza Vitest para executar testes automatizados.

Para executar os testes:

```bash
npm run test:unit -- --run
```

Os testes existentes incluem verificações de componentes e serviços, como hábitos, diárias e mensagens de boas-vindas.

Na última verificação registrada durante o desenvolvimento, foram aprovados **15 testes em 4 arquivos**.

## 📦 Build de produção

Para gerar a versão otimizada:

```bash
npm run build
```

Os arquivos gerados ficam na pasta:

```text
dist/
```

---

## 🗺️ Próximas melhorias

Algumas possibilidades de evolução do QuestLife:

- Estatísticas de produtividade.
- Sistema de conquistas.
- Novos itens e recompensas.
- Mais interações com a Mippy.
- Personalização do personagem.
- Calendário de atividades.
- Missões especiais e desafios.
- Backend e banco de dados.
- Sincronização entre dispositivos.
- Notificações e lembretes.

Essas funcionalidades representam ideias para versões futuras, não recursos necessariamente disponíveis na versão atual.

---

## ⚠️ Limitações atuais

O QuestLife é um MVP acadêmico desenvolvido com armazenamento local.

Atualmente:

- Não possui backend.
- Não utiliza banco de dados remoto.
- A autenticação é local.
- Não possui recuperação de senha por e-mail.
- Não sincroniza dados entre dispositivos.

---

## 🎯 Objetivo acadêmico

O projeto foi desenvolvido para aplicar conhecimentos de desenvolvimento web e lógica de programação em uma aplicação funcional.

Durante o desenvolvimento, foram trabalhados conceitos como:

- Componentização.
- CRUD.
- Formulários e validações.
- JavaScript.
- Gerenciamento de estado.
- Roteamento.
- Persistência de dados.
- Regras de negócio.
- Organização de serviços.
- Testes automatizados.
- Versionamento com Git e GitHub.

---

## 👩‍💻 Autoria

**Maria Clara Ferreira Alves**

Tecnólogo em Análise e Desenvolvimento de Sistemas em formação.

Áreas de interesse:

- Engenharia de Software.
- Engenharia de Dados.
- Desenvolvimento Backend.

## 🔗 Repositório

[github.com/mariaclaraferreira08/QuestLife](https://github.com/mariaclaraferreira08/QuestLife)

## 📄 Licença e uso

Projeto desenvolvido para fins acadêmicos, educacionais, de estudo e portfólio.

---

<p align="center">
  ⚔️ <strong>QuestLife</strong>
</p>

<p align="center">
  Transforme suas tarefas em uma aventura.
</p>

<p align="center">
  © 2026 · Desenvolvido por Maria Clara Ferreira Alves
</p>
