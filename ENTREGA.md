# Toque de Limpezas — entrega da demonstração

Website de página única (Next.js 16, React 19, TypeScript, Tailwind 4), pronto para a Netlify.

## Modo de demonstração (ativo)
- No topo aparece a faixa **"Demonstração · Proposta de website para a Toque de Limpezas, em avaliação"**.
- O Google não indexa o site (meta `noindex` e robots.txt `Disallow: /`).
- Quando a cliente aprovar: em `lib/business.ts` mudar `demo: true` para `demo: false` e publicar de novo. A faixa desaparece e o site abre-se ao Google (sitemap incluído).

## Imagens
- Cada fotografia existe em 3 larguras WebP (640, 1080 e 1600): o telemóvel descarrega só a que precisa. A página inicial pesa ~350 KB no primeiro carregamento.
- Os originais (JPG da cliente e as versões melhoradas em PNG) estão em `fotografias-originais/`, fora de `public/`: ficam guardados no projeto mas não são publicados.

## Publicar na Netlify
1. Pôr a pasta num repositório no GitHub (privado).
2. Na Netlify: **Add new site → Import an existing project** e escolher o repositório.
3. Não é preciso configurar nada: o `netlify.toml` já define o comando (`pnpm build`), a pasta (`.next`) e o Node 22. A Netlify deteta o Next.js e instala o runtime sozinha.
4. Testar no telemóvel: o formulário deve abrir o WhatsApp com a mensagem preenchida.
6. Se mudar o endereço (domínio próprio), a variável `URL` da Netlify atualiza sozinha o sitemap, o robots e as imagens de partilha.

## Como o formulário funciona
- O pedido é enviado **por WhatsApp**: ao carregar em "Enviar pedido por WhatsApp", o site monta uma mensagem em texto simples (sem emojis) com o nome, o contacto, o serviço, a localidade e os detalhes, e abre a conversa com o +351 919 293 809. O cliente só tem de carregar em enviar.
- O site não guarda nem envia dados para nenhum servidor (sem Netlify Forms). A Política de Privacidade explica isto.
- Os campos obrigatórios e o consentimento têm de estar preenchidos antes de abrir o WhatsApp.

## Alterar dados
Tudo está em `lib/business.ts`: nome, slogan, WhatsApp, logótipo, serviços, fotografias e endereço do site.
- **Logótipo:** ficheiros em `public/` (`logo-toque-de-limpezas.png`, `-claro.png` e `logo-marca.png`), definidos em `logo`.
- **Galeria:** fotografias em `gallery` e `beforeAfter` (com as dimensões reais, para não serem cortadas à toa). Cada uma abre em ecrã inteiro ao clicar.
- **Fotografias dos serviços:** as marcadas `illustrative: true` mostram a etiqueta "Imagem ilustrativa". Ao trocar por fotografias da cliente, mudar para `false`.

## Por confirmar com a cliente
- [x] Logótipo: integrado a 30/11/2026 (cabeçalho, rodapé em versão clara, favicon e imagem de partilha).
- [x] Fotografias: são as que a cliente pediu para usar (pasta fotografias_jpg, 30/11/2026). Originais intactos em `fotografias-originais/`; no site estão cópias com ligeira melhoria de luz e nitidez, em qualidade máxima. A montagem 07 não é usada: o antes/depois passou a comparador interativo com as fotos 01 e 02.
- [ ] Confirmar com a cliente que está bem mostrar a foto "depois" do micro-ondas: vê-se o reflexo de uma pessoa a fotografar com o telemóvel.
- [ ] Zona de atuação (hoje: "Contacte-nos para confirmar a disponibilidade na sua zona").
- [ ] Horários (omitidos).
- [x] Email: toquedelimpezas@hotmail.com (dado pela cliente a 30/11/2026), nos contactos, no rodapé e na Política de Privacidade.
- [ ] Dados legais para a Política de Privacidade: nome da entidade ou empresária, NIF, morada e contacto para pedidos de privacidade.
- [ ] Domínio próprio (ex.: toquedelimpezas.pt), se quiser.

## Verificado antes da entrega (30/11/2026)
- Testado em iPhone SE, iPhone 13, iPhone 15 Pro Max, Galaxy S8/S9+, Pixel 7, iPad Mini e computador (1440 e 1920): sem deslocação horizontal, sem imagens partidas, sem erros; botões e links com pelo menos 44 px de altura no telemóvel.
- Compilação de produção sem erros.
- 8 botões de WhatsApp, todos para +351 919 293 809, com mensagem por serviço.
- "MF Limpezas" não aparece em nenhum ficheiro.
- Slogan "Transformamos espaços em excelência" no título, no cabeçalho e no rodapé.
- Um só H1; sem deslocação horizontal no telemóvel; menu móvel com 7 links.
- Formulário: os 5 campos obrigatórios bloqueiam o envio vazio.
- [ ] As 4 fotografias da galeria foram trocadas (30/11/2026) por versões melhoradas que a cliente enviou. Parecem retocadas com IA e têm objetos que não estão nas originais (ex.: frascos no nicho da casa de banho, livros na sala). Confirmar com a cliente que mostram o espaço real tal como ficou; se não, usar as originais em `fotografias-originais/`.
