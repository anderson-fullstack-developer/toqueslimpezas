export const business = {
  name: 'Toque de Limpezas',
  slogan: 'Transformamos espaços em excelência',
  whatsappNumber: '351919293809',
  whatsappDisplay: '+351 919 293 809',
  email: 'toquedelimpezas@hotmail.com',
  // Logótipo da cliente (versão completa, versão clara para fundos escuros e só o símbolo).
  logo: { full: '/logo-toque-de-limpezas.png', light: '/logo-toque-de-limpezas-claro.png', mark: '/logo-marca.png' } as
    { full: string; light: string; mark: string } | null,
  locations: [] as string[],
  // Endereço público. Na Netlify, a variável URL é definida automaticamente na compilação.
  siteUrl: process.env.URL || 'https://toque-de-limpezas.netlify.app',
  // Enquanto for demonstração: aviso no topo e o Google não indexa. Passar a false quando a cliente aprovar.
  demo: true,
}

// Imagens ilustrativas (de banco) levam a etiqueta "Imagem ilustrativa"; as restantes são da Toque de Limpezas.
export const images = {
  hero: { src: '/images/clean-home-1200.webp', alt: 'Sala de estar luminosa, organizada e cuidada', illustrative: true },
  about: { src: '/images/cleaning-detail-1200.webp', alt: 'Cuidado atento na limpeza de uma bancada', illustrative: true },
}

export const services = [
  {
    title: 'Limpeza doméstica',
    description: 'Cuidamos da limpeza da sua casa, proporcionando espaços organizados, agradáveis e preparados para o seu dia a dia.',
    icon: 'house',
    image: '/images/foto-sala-de-estar-1080.webp',
    imageAlt: 'Sala de estar com sofá em tons neutros, limpa e arrumada',
    illustrative: false,
  },
  {
    title: 'Limpeza de escritórios',
    description: 'Serviços de limpeza para escritórios e espaços profissionais, contribuindo para ambientes de trabalho mais cuidados.',
    icon: 'briefcase',
    image: '/images/cleaning-detail-1200.webp',
    imageAlt: 'Limpeza cuidada de uma superfície de trabalho',
    illustrative: true,
  },
  {
    title: 'Limpeza pós-obra',
    description: 'Limpeza de espaços após obras ou remodelações, ajudando a remover resíduos e sujidade da intervenção.',
    icon: 'sparkles',
    image: '/images/foto-quarto-1080.webp',
    imageAlt: 'Quarto limpo e arrumado, pronto a usar',
    illustrative: false,
  },
  {
    title: 'Limpeza de condomínios',
    description: 'Manutenção da limpeza das áreas comuns dos edifícios, incluindo entradas, escadas e outros espaços partilhados.',
    icon: 'building',
    image: '/images/clean-home-1200.webp',
    imageAlt: 'Espaço interior luminoso e cuidado',
    illustrative: true,
  },
  {
    title: 'Limpeza de alojamentos locais',
    description: 'Limpeza e preparação de alojamentos locais para receber novos hóspedes em boas condições.',
    icon: 'key',
    image: '/images/foto-quarto-cama-redonda-1080.webp',
    imageAlt: 'Quarto preparado para receber hóspedes, com a cama arrumada',
    illustrative: false,
  },
] as const

// Fotografias da Toque de Limpezas (pedidas pela cliente). width/height são as dimensões reais.
export const gallery = [
  { src: '/images/foto-casa-de-banho-1080.webp', width: 911, height: 1727, area: 'banho', caption: 'Casa de banho', alt: 'Casa de banho em mármore claro com banheira e lavatório, limpa e brilhante' },
  { src: '/images/foto-quarto-cama-redonda-1080.webp', width: 1672, height: 941, area: 'suite', caption: 'Quarto com cama redonda', alt: 'Quarto com cama redonda, roupa clara e cortinas luminosas, tudo arrumado' },
  { src: '/images/foto-sala-de-estar-1080.webp', width: 1321, height: 1191, area: 'sala', caption: 'Sala de estar', alt: 'Sala de estar luminosa com sofá em tons neutros e chão limpo' },
  { src: '/images/foto-quarto-1080.webp', width: 1206, height: 1305, area: 'quarto', caption: 'Quarto preparado', alt: 'Quarto preparado com cama feita e luz natural' },
] as const

export const beforeAfter = {
  before: { src: '/images/foto-microondas-antes-1080.webp', alt: 'Interior do micro-ondas antes da limpeza, com sujidade nas paredes' },
  after: { src: '/images/foto-microondas-depois-1080.webp', alt: 'Interior do micro-ondas depois da limpeza, limpo e brilhante' },
  width: 1150, height: 1460,
  caption: 'Micro-ondas · antes e depois da limpeza',
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}

// Larguras disponíveis de cada imagem (ficheiros nome-640.webp, nome-1080.webp…), para o browser escolher a mais leve.
export function srcSet(src: string) {
  const m = src.match(/^(.*)-(\d+)\.webp$/)
  if (!m) return undefined
  const widths = m[2] === '1200' ? [640, 1200] : [640, 1080, 1600]
  return widths.map((w) => `${m[1]}-${w}.webp ${w}w`).join(', ')
}
export const largest = (src: string) => src.replace(/-1080\.webp$/, '-1600.webp')
