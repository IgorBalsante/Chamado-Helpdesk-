# Sistema de Chamados Helpdesk

## 📋 Visão Geral
Sistema de abertura de chamados de helpdesk desenvolvido para equipes com necessidade de suporte. Permite que os colaboradores abram chamados técnicos de forma organizada e rastreável.

## ✨ Funcionalidades

### 🎯 Principais Recursos
- **Formulário Inteligente**: Preenchimento automático do setor baseado no gestor selecionado
- **Interface Responsiva**: Adapta-se a diferentes tamanhos de tela
- **Confirmação de Envio**: Modal de confirmação antes do envio do chamado
- **Limpeza de Campos**: Botão para limpar todos os campos do formulário

### 📊 Campos do Formulário
- **E-mail**: E-mail do solicitante
- **Nome**: Nome completo do solicitante
- **Gestor/Gestora**: Lista de gestores disponíveis
- **Setor**: Preenchido automaticamente de acordo com o gestor selecionado
- **Descrição do Problema/Ajuste**: Campo para detalhar o chamado

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura da página
- **CSS3**: Estilização responsiva
- **JavaScript**: Validações e interatividade
- **Font Awesome**: Ícones
- **Google Fonts**: Tipografia (Playfair Display e Roboto)

## 📁 Estrutura do Projeto
```
Chamado Helpdesk/
├── assets/            # Recursos estáticos
│   ├── css/           # Folhas de estilo
│   │   └── styles.css
│   └── js/            # Scripts JavaScript
│       └── script.js
├── index.html         # Página principal do formulário
└── README.md          # Documentação do projeto
```

## ⚙️ Configuração do Ambiente

### Requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Não é necessário servidor web (pode ser aberto diretamente no navegador)

### Instalação
1. Faça o download do projeto
2. Abra o arquivo `index.html` em um navegador web

## 🚀 Guia de Uso

### Abrindo um Novo Chamado
1. Preencha seu e-mail
2. Informe seu nome completo
3. Selecione seu gestor na lista
4. O campo de setor será preenchido automaticamente
5. Descreva detalhadamente o problema ou ajuste necessário
6. Clique em "Enviar"
7. Confirme o envio no modal que aparecer

### Limpando o Formulário
- Clique no botão "Limpar" para apagar todos os campos

## 🎨 Personalização

### Adicionando/Editando Gestores
1. Abra o arquivo `index.html`
2. Localize o elemento `<select>` com id="responsible"
3. Adicione ou edite as opções da lista de gestores

### Gestores Atuais
- Carlos Eduardo
- Fernanda Lima
- Rafael Costa
- Juliana Almeida
- Marcos Vinícius
- Patrícia Santos
- Outro

## 📅 Próximos Passos
- [ ] Implementar backend para processar os chamados
- [ ] Adicionar confirmação por e-mail
- [ ] Implementar sistema de acompanhamento de status

## 📞 Suporte
Para suporte ou dúvidas, entre em contato com o departamento de TI.

---
*Documentação atualizada em 20/10/2025*

<div style="text-align: center; margin-top: 30px;">
  <img src="https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow" alt="Status: Em Desenvolvimento">
  <img src="https://img.shields.io/badge/Versão-0.9.0-orange" alt="Versão: 0.9.0">
</div>
