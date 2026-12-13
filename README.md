# EmBox - Site Institucional

Site institucional moderno, responsivo e profissional para a **EmBox**, fabricante de caixas e embalagens para pizzarias.

## 🚀 Tecnologias

- **React 19** com TypeScript
- **Vite** para build e desenvolvimento
- **Tailwind CSS** para estilização
- **Lucide React** para ícones
- **React Scroll** para navegação suave
- **clsx** + **tailwind-merge** para composição de classes

## 📁 Estrutura do Projeto

```
embbox-site/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Cabeçalho com navegação e menu mobile
│   │   │   └── Footer.tsx      # Rodapé com links e contatos
│   │   ├── sections/
│   │   │   ├── Hero.tsx        # Banner principal
│   │   │   ├── About.tsx       # Quem somos
│   │   │   ├── Products.tsx    # Vitrine de produtos
│   │   │   ├── Differentials.tsx # Diferenciais
│   │   │   ├── CTA.tsx         # Chamada comercial
│   │   │   └── Contact.tsx     # Contato com formulário
│   │   └── ui/
│   │       ├── Button.tsx      # Botão reutilizável
│   │       ├── Card.tsx        # Card reutilizável
│   │       ├── Input.tsx       # Input reutilizável
│   │       ├── Textarea.tsx    # Textarea reutilizável
│   │       └── Pattern.tsx     # Padrões de fundo SVG
│   ├── lib/
│   │   └── utils.ts            # Utilitários (cn)
│   ├── App.tsx                 # Componente principal
│   ├── main.tsx                # Entry point
│   └── index.css               # Estilos globais + Tailwind
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Seções do Site

1. **Hero** - Banner principal com frase de impacto, CTAs e indicadores de confiança
2. **Empresa (Quem Somos)** - Apresentação da EmBox, especialização e valores
3. **Produtos** - Vitrine com 4 categorias navegáveis:
   - Caixas Tradicionais
   - Caixas Sextavadas
   - Embalagens Personalizadas
   - Outros Modelos
4. **Diferenciais** - 8 diferenciais competitivos + CTA destacado
5. **CTA Comercial** - Seção de conversão forte
6. **Contato** - WhatsApp, formulário validado e canais de atendimento
7. **Footer** - Links, contatos, redes sociais e direitos reservados

## ⚙️ Instalação e Execução

### Pré-requisitos
- Node.js 18+
- npm 9+

### Instalação

```bash
# Clone ou navegue até o diretório
cd embbox-site

# Instale as dependências
npm install
```

### Desenvolvimento

```bash
# Inicia o servidor de desenvolvimento
npm run dev

# O site estará disponível em http://localhost:3000
```

### Build de Produção

```bash
# Gera build otimizado na pasta dist/
npm run build

# Preview do build de produção
npm run preview
```

### Linting

```bash
# Executa o linter (oxlint)
npm run lint
```

## 🎯 Funcionalidades Principais

- ✅ **Totalmente Responsivo** - Mobile-first, breakpoints: sm, md, lg, xl
- ✅ **Menu Mobile** - Hamburger menu com animação suave
- ✅ **Navegação Suave** - Scroll suave entre seções (react-scroll)
- ✅ **Animações** - Fade-in, slide-up com CSS animations
- ✅ **Acessibilidade** - ARIA labels, foco visível, semântica HTML5
- ✅ **SEO Básico** - Meta tags, Open Graph, Twitter Cards, JSON-LD
- ✅ **Formulário Validado** - Validação client-side com feedback visual
- ✅ **Integração WhatsApp** - Todos botões de orçamento abrem WhatsApp pré-preenchido
- ✅ **Componentes Reutilizáveis** - Button, Card, Input, Textarea, Pattern
- ✅ **Tipografia Profissional** - Inter + Plus Jakarta Sans via Google Fonts
- ✅ **Performance** - Code splitting, tree shaking, CSS otimizado

## 🎨 Identidade Visual

### Cores
- **Primary (Azul)**: `#1e40af` (primary-800) - Cor principal da marca
- **Neutros**: Escala completa do neutral-50 ao neutral-950
- **WhatsApp**: `#25D366` para botões de ação principal
- **Estados**: Success (green), Error (red), Warning (amber)

### Tipografia
- **Display**: Plus Jakarta Sans (títulos)
- **Body**: Inter (textos)

### Espaçamento
- Sistema baseado em 4px (Tailwind default)
- Container max-width: 80rem (1280px)

## 📱 Breakpoints Responsivos

| Breakpoint | Largura | Uso |
|------------|---------|-----|
| sm | 640px | Tablets retrato |
| md | 768px | Tablets paisagem |
| lg | 1024px | Desktops pequenos |
| xl | 1280px | Desktops grandes |

## 🔧 Personalização

### Cores da Marca
Edite `tailwind.config.js` na seção `colors.primary` para alterar a paleta de cores.

### Fontes
Modifique as fontes em `tailwind.config.js` (`fontFamily`) e em `index.html` (preload/Google Fonts).

### Conteúdo
Todos os textos estão nos componentes em `src/components/sections/`. Dados provisórios estão claramente identificados.

### WhatsApp
Altere o número em todos os links `wa.me/5511999999999` para o número real da empresa.

## 📦 Deploy

### GitHub Pages

O deploy é executado automaticamente pelo GitHub Actions ao enviar alterações para a branch `main`.
Depois do primeiro envio, em **Settings → Pages**, selecione **GitHub Actions** como origem, se ainda não estiver configurado.
O site ficará disponível em `https://alexmatos-dev.github.io/emboxcaixas/`.

```bash
npm ci
npm run build
```

### Vercel (Recomendado)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Arraste a pasta dist/ para o Netlify Drop
```

### Servidor Próprio
```bash
npm run build
# Sirva a pasta dist/ com Nginx, Apache ou similar
```

## 📝 Notas Importantes

1. **Dados Provisórios**: Telefones, e-mails, endereço e redes sociais são placeholders. Substitua pelos dados reais da EmBox.

2. **Imagens**: O site usa SVGs inline e padrões CSS para ilustrações. Para fotos reais de produtos, substitua os placeholders por imagens otimizadas (WebP, tamanhos responsivos).

3. **Backend do Formulário**: O formulário atual abre WhatsApp com os dados preenchidos. Para envio via API, implemente endpoint em `Contact.tsx` no `handleSubmit`.

4. **Analytics**: Adicione Google Analytics / GA4 no `index.html` se necessário.

5. **LGPD**: Atualize a Política de Privacidade e Termos de Uso nos links do footer.

## 🤝 Contribuição

1. Fork o projeto
2. Crie branch: `git checkout -b feature/nova-funcionalidade`
3. Commit: `git commit -m 'feat: adiciona nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra Pull Request

## 📄 Licença

Projeto proprietário da EmBox. Todos os direitos reservados.

---

Desenvolvido com ❤️ para a **EmBox** - Embalagens que valorizam sua marca.