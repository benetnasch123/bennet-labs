# Bennet Labs — Website

Site institucional da **Bennet Labs**, empresa de desenvolvimento de software, inteligência artificial e automações.

Construído **100% em HTML5, CSS3 e JavaScript puro (Vanilla JS)** — sem frameworks, sem bibliotecas externas, sem dependências de build.

## Estrutura

```
bennet-labs/
├── index.html          # Home (hero, serviços, projetos, tecnologias, diferenciais, CTA)
├── sobre.html          # Sobre o fundador + formação
├── servicos.html       # Serviços detalhados + processo de trabalho
├── projetos.html       # Portfólio de projetos
├── produtos.html       # Produtos próprios (AutoCut Studio)
├── contato.html        # Formulário + canais de contato
│
├── assets/
│   ├── css/
│   │   ├── variables.css    # Design tokens (cores, espaçamentos, sombras)
│   │   ├── style.css        # Reset, layout, seções
│   │   ├── components.css   # Logo, botões, cards, ícones, animações
│   │   └── responsive.css   # Breakpoints: 1100px / 900px / 640px
│   ├── js/
│   │   ├── main.js          # Formulário, detalhes de projetos, ano dinâmico
│   │   ├── animations.js    # Scroll reveal, contadores, scroll suave
│   │   └── menu.js          # Menu fixo, glassmorphism, menu mobile
│   ├── images/
│   ├── icons/
│   └── videos/
└── README.md
```

## Como executar

Basta abrir `index.html` no navegador. Para um servidor local:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Design

| Token | Valor |
|---|---|
| Fundo | `#09090B` / `#0F172A` |
| Cards | `#1E293B` |
| Cor principal | `#2563EB` |
| Hover | `#3B82F6` |
| Texto | `#F8FAFC` |
| Texto secundário | `#94A3B8` |
| Fonte | Inter (Google Fonts) |

A logo é feita apenas com HTML/CSS (hexágono via `clip-path`). Todas as ilustrações são SVG inline — nenhuma imagem externa é carregada.

## Personalização

- **Número de WhatsApp:** altere a constante `WHATSAPP` no topo de `assets/js/main.js` e os links `wa.me` nos HTMLs.
- **E-mail e redes sociais:** ajuste os links no rodapé e em `contato.html`.
- **Cores e espaçamentos:** todos centralizados em `assets/css/variables.css`.

## Acessibilidade e performance

- HTML semântico, `aria-label` nos elementos interativos e navegação por teclado (ESC fecha o menu).
- Respeita `prefers-reduced-motion`.
- Zero dependências: carregamento praticamente instantâneo.

© 2026 Bennet Labs. Todos os direitos reservados.
