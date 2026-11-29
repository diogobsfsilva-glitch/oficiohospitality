# Ofício Hospitality

Website da Ofício Hospitality, consultoria em hotelaria e restauração de Diogo Fonseca e Silva.
Site estático em português e inglês, sem dependências: HTML, CSS e JavaScript simples, gerados por um script Node.

## Páginas

| Português | Inglês |
|---|---|
| `/` | `/en/` |
| `/servicos/` | `/en/services/` |
| `/contacto/` | `/en/contact/` |
| `/privacidade/` | `/en/privacy/` |

## Como editar

- **Textos** (as duas línguas): `src/content.mjs`. As duas línguas têm a mesma estrutura; ao mudar uma, mudar a outra.
- **Contactos e ligações**: `config.json`.
- **Aspeto**: `src/assets/css/site.css` (cores no topo, em `:root`).
- **Estrutura das páginas**: `src/build.mjs`.

Depois de editar, gerar o site:

```bash
npm run build
```

O resultado fica em `dist/`.

## Publicação

O site está na Vercel (projeto `oficiohospitality`), ligado a este repositório: cada `git push` para `main` gera e publica automaticamente em https://oficiohospitality.com (também acessível em https://oficiohospitality.vercel.app).

DNS (GoDaddy): registo A `@` para `216.198.79.1` e CNAME `www` para `6fbe6a54795650c4.vercel-dns-017.com`. O `www` redireciona para o domínio sem `www`. Não mexer nos registos MX/TXT do email.

## Antes de publicar: preencher `config.json`

Enquanto estes campos estiverem vazios, o site mostra-os destacados a amarelo e o build lista-os no fim.

| Campo | O que é |
|---|---|
| `email` | Email de contacto (ex.: `diogo@oficiohospitality.pt`) |
| `phone` | Telefone, como deve aparecer (ex.: `+351 912 345 678`) |
| `whatsapp` | Número de WhatsApp com indicativo, só algarismos (ex.: `351912345678`) |
| `formEndpoint` | Endereço do serviço que recebe o formulário (ex.: Formspree). Se ficar vazio, o formulário abre o email do visitante com a mensagem preenchida. |
| `company.legalName`, `nif`, `address` | Dados da empresa para a política de privacidade |
| `siteUrl` | Endereço oficial do site, usado em SEO e partilhas (`https://oficiohospitality.com`). |

## Logotipo

Os ficheiros do logotipo estão em `brand/`:

| Ficheiro | Uso |
|---|---|
| `oficio-logo-tinta.svg` / `.png` | Logotipo em escuro, para fundos claros (documentos, propostas, assinatura de email) |
| `oficio-logo-branco.svg` / `.png` | Logotipo em branco, para fundos escuros ou azuis |
| `oficio-logo-azul.svg` / `.png` | Logotipo em azul cobalto |
| `oficio-icone.svg` / `.png` | Ícone quadrado (foto de perfil no LinkedIn, WhatsApp) |

Os SVG têm o texto convertido em contornos, por isso não dependem das fontes instaladas. Para os regenerar:
`python scripts/logo.py` (requer `pip install fonttools brotli`) e depois `node scripts/brand-png.cjs`.

## Fotografias

As fotografias estão em `src/assets/img/photos/`, em WebP e em dois tamanhos cada. As do banco de imagens são gratuitas para uso comercial (licenças Unsplash e Pexels) e não obrigam a citar o autor. As restantes (empregado, carta e galeria «Onde o serviço acontece») foram fornecidas pelo cliente, que declarou ter direitos sobre elas; na do empregado foi retirado o bordado com o nome de outro estabelecimento. A origem de cada uma, o texto alternativo (PT/EN) e o sítio onde aparece estão em `src/images.mjs`.

Para trocar uma fotografia, substitua os dois ficheiros com o mesmo nome e a mesma proporção, e atualize o texto alternativo em `src/images.mjs`.

## Outros comandos

```bash
npm run preview   # gera dist-preview/ com links para index.html (para abrir sem servidor)
npm run og        # regenera as imagens de partilha (requer Playwright)
npm run serve     # gera e serve localmente
```

## Notas

- As fontes (Cormorant Garamond e Instrument Sans) estão alojadas no próprio site, sem pedidos ao Google (RGPD).
- Ícones: Phosphor Icons (licença MIT).
- Respeita o modo escuro do sistema e a preferência "reduzir movimento".
- Segunda fase prevista: checklist para download e secção de artigos.
