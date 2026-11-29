# Ofício Hospitality

Website da Ofício Hospitality, consultoria em hotelaria e restauração de Diogo Fonseca e Silva.
Site estático em português e inglês, sem dependências: HTML, CSS e JavaScript simples, gerados por um script Node.

## Páginas

| Português | Inglês |
|---|---|
| `/` | `/en/` |
| `/servicos/` | `/en/services/` |
| `/percurso/` | `/en/experience/` |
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
| `bookingUrl` | Ligação da agenda para marcar chamadas (Calendly, Cal.com, Google Calendar) |
| `formEndpoint` | Endereço do serviço que recebe o formulário (ex.: Formspree). Se ficar vazio, o formulário abre o email do visitante com a mensagem preenchida. |
| `company.legalName`, `nif`, `address` | Dados da empresa para a política de privacidade |
| `siteUrl` | Endereço oficial do site, usado em SEO e partilhas (`https://oficiohospitality.com`). |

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
