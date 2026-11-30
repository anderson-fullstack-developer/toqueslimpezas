'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Building2,
  Check, ChevronDown, ChevronLeft, ChevronRight, Expand, Mail, Clock3, House, KeyRound, Menu, MessageCircle, Sparkles,
  X, type LucideIcon,
} from 'lucide-react'
import { beforeAfter, business, gallery, images, largest, services, srcSet, whatsappUrl } from '@/lib/business'

// Imagem que ocupa o contentor (como o "fill" do next/image), com srcset para o telemóvel descarregar a versão pequena.
function Pic({ src, alt, sizes, className = 'cover-image', priority = false }: { src: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} srcSet={srcSet(src)} sizes={sizes} alt={alt} className={`pic-fill ${className}`} loading={priority ? 'eager' : 'lazy'} decoding="async" {...(priority ? { fetchPriority: 'high' as const } : {})} />
}

function DemoBanner() {
  if (!business.demo) return null
  return <div className="demo-banner" role="note"><strong>Demonstração</strong><span>Proposta de website para a Toque de Limpezas, em avaliação. Alguns conteúdos ainda estão por confirmar.</span></div>
}

const Illustrative = () => <span className="illustrative-tag">Imagem ilustrativa</span>

const navigation = [
  ['Início', '#inicio'],
  ['Serviços', '#servicos'],
  ['Sobre nós', '#sobre'],
  ['Galeria', '#galeria'],
  ['Como trabalhamos', '#processo'],
  ['Contactos', '#contactos'],
]

const iconMap: Record<string, LucideIcon> = {
  house: House,
  briefcase: BriefcaseBusiness,
  sparkles: Sparkles,
  building: Building2,
  key: KeyRound,
}

function Brand({ inverse = false }: { inverse?: boolean }) {
  // Rodapé (fundo escuro): logótipo completo na versão clara.
  if (inverse && business.logo) {
    return (
      <a href="#inicio" className="brand brand-inverse brand-logo-full" aria-label="Toque de Limpezas — início">
        <img src={business.logo.light} alt="Toque de Limpezas" width={935} height={692} loading="lazy" decoding="async" />
      </a>
    )
  }
  return (
    <a href="#inicio" className={`brand${inverse ? ' brand-inverse' : ''}`} aria-label="Toque de Limpezas — início">
      {business.logo
        ? <img className="brand-logo-mark" src={business.logo.mark} alt="" width={494} height={393} aria-hidden="true" />
        : <span className="brand-mark" aria-hidden="true"><Sparkles size={21} strokeWidth={1.6} /></span>}
      <span className="brand-copy"><strong>Toque de <span>Limpezas</span></strong><small>{business.slogan}</small></span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="button button-dark header-cta" href={whatsappUrl('Olá! Gostaria de solicitar um orçamento para um serviço da Toque de Limpezas.')} target="_blank" rel="noreferrer">
          Pedir orçamento <ArrowUpRight size={16} />
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel">
        {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowRight size={15} /></a>)}
        <a className="button button-dark" href={whatsappUrl('Olá! Gostaria de solicitar um orçamento para um serviço da Toque de Limpezas.')} target="_blank" rel="noreferrer">Pedir orçamento <ArrowUpRight size={16} /></a>
      </nav>}
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> Cuidado que se sente</div>
          <h1>Transformamos espaços <em>em excelência.</em></h1>
          <p className="hero-description">Cuidamos da limpeza dos seus espaços com atenção ao detalhe, para que possa desfrutar de ambientes mais limpos, agradáveis e acolhedores.</p>
          <div className="hero-actions">
            <a className="button button-gold" href={whatsappUrl('Olá! Gostaria de solicitar um orçamento para um serviço da Toque de Limpezas.')} target="_blank" rel="noreferrer">Solicitar orçamento grátis <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#servicos">Conhecer os serviços <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note"><span className="note-check"><Check size={13} /></span> Orçamentos gratuitos e sem compromisso</div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <Pic src={images.hero.src} alt={images.hero.alt} sizes="(max-width: 800px) 100vw, 52vw" className="hero-image" priority />{images.hero.illustrative && <Illustrative />}
          </div>
          <div className="image-caption"><span>O cuidado está nos detalhes</span><span className="caption-sparkle"><Sparkles size={19} /></span></div>
          <div className="hero-stamp" aria-label="Um espaço cuidado faz toda a diferença"><span>Um espaço</span><Sparkles size={18} /><span>faz a diferença</span></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>Bem-vindo à Toque de Limpezas</span><span className="hero-bottom-rule" /><a href="#servicos" aria-label="Descer para os serviços"><ArrowDown size={16} /></a></div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description?: string; centered?: boolean }) {
  return <div className={`section-heading${centered ? ' centered' : ''}`}><span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function Services() {
  return (
    <section className="services section-pad" id="servicos">
      <div className="container">
        <div className="services-heading-row"><SectionHeading eyebrow="O que fazemos" title="Os nossos serviços de limpeza" description="Soluções cuidadas para diferentes espaços e necessidades." /><span className="section-index">01 <span>/ 05</span></span></div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon]
            const message = `Olá! Gostaria de pedir um orçamento para ${service.title.toLowerCase()}.`
            return <article className={`service-card${index === 0 ? ' service-featured' : ''}`} key={service.title}>
              <div className="service-image"><Pic src={service.image} alt={service.imageAlt} sizes="(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 33vw" />{service.illustrative && <Illustrative />}<span className="service-icon"><Icon size={20} strokeWidth={1.8} /></span></div>
              <div className="service-content"><span className="service-number">0{index + 1}</span><h3>{service.title}</h3><p>{service.description}</p><a className="service-link" href={whatsappUrl(message)} target="_blank" rel="noreferrer">Pedir orçamento <ArrowUpRight size={15} /></a></div>
            </article>
          })}
          <article className="service-card service-more">
            <span className="service-more-icon" aria-hidden="true"><MessageCircle size={24} strokeWidth={1.6} /></span>
            <h3>Precisa de outro tipo de limpeza?</h3>
            <p>Diga-nos que espaço tem e do que precisa. Analisamos o seu pedido e respondemos com uma proposta adequada, sem compromisso.</p>
            <a className="button button-gold" href={whatsappUrl('Olá! Gostaria de saber se fazem um tipo de limpeza que não está na lista do site.')} target="_blank" rel="noreferrer">Fale connosco <ArrowUpRight size={16} /></a>
          </article>
        </div>
      </div>
    </section>
  )
}

function About() {
  const values = [
    ['01', 'Atenção ao detalhe'],
    ['02', 'Soluções adaptadas'],
    ['03', 'Facilidade no contacto'],
  ]
  return (
    <section className="about section-pad" id="sobre">
      <div className="container about-grid">
        <div className="about-visual"><div className="about-photo"><Pic src={images.about.src} alt={images.about.alt} sizes="(max-width: 800px) 100vw, 45vw" />{images.about.illustrative && <Illustrative />}</div><div className="about-photo-accent" /><div className="about-note"><Sparkles size={17} /><span>Um toque de cuidado<br />em cada espaço.</span></div></div>
        <div className="about-copy"><SectionHeading eyebrow="Quem somos" title="A Toque de Limpezas" /><p>Na Toque de Limpezas, acreditamos que um espaço limpo faz toda a diferença no bem-estar e no conforto de quem o utiliza.</p><p>O nosso objetivo é prestar serviços de limpeza adaptados às necessidades de cada cliente, valorizando a atenção ao detalhe e o cuidado com cada espaço.</p><p>Seja numa habitação, num escritório, num condomínio ou num alojamento local, procuramos oferecer uma solução adequada a cada situação.</p>
          <div className="values-list">{values.map(([number, text]) => <div className="value-item" key={number}><span>{number}</span><strong>{text}</strong><Check size={16} /></div>)}</div>
          <a className="text-link about-link" href="#contactos">Vamos conversar <ArrowRight size={15} /></a>
        </div>
      </div>
    </section>
  )
}

type Shot = { src: string; alt: string; caption: string; width: number; height: number }

// Full-screen viewer: arrows / swipe to move, Esc or click outside to close. Locks page scroll while open.
function Lightbox({ shots, index, onClose, onMove }: { shots: readonly Shot[]; index: number; onClose: () => void; onMove: (i: number) => void }) {
  const shot = shots[index]
  const touch = useRef<number | null>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove((index + 1) % shots.length)
      if (e.key === 'ArrowLeft') onMove((index - 1 + shots.length) % shots.length)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = previous }
  }, [index, shots.length, onClose, onMove])
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={shot.caption} onClick={onClose}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        touch.current = null
        if (Math.abs(dx) > 50) onMove((index + (dx < 0 ? 1 : -1) + shots.length) % shots.length)
      }}>
      <button className="lightbox-close" aria-label="Fechar" onClick={onClose}><X size={22} /></button>
      {shots.length > 1 && <button className="lightbox-nav prev" aria-label="Fotografia anterior" onClick={(e) => { e.stopPropagation(); onMove((index - 1 + shots.length) % shots.length) }}><ChevronLeft size={26} /></button>}
      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={largest(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} decoding="async" />
        <figcaption><span>{shot.caption}</span><span>{index + 1} / {shots.length}</span></figcaption>
      </figure>
      {shots.length > 1 && <button className="lightbox-nav next" aria-label="Fotografia seguinte" onClick={(e) => { e.stopPropagation(); onMove((index + 1) % shots.length) }}><ChevronRight size={26} /></button>}
    </div>
  )
}

// Drag (or use the keyboard) to compare before and after.
function BeforeAfterSlider() {
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }
  return (
    <figure className="before-after">
      <div className="ba-frame" ref={box} style={{ aspectRatio: `${beforeAfter.width} / ${beforeAfter.height}` }}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX) }}
        onPointerMove={(e) => { if (dragging.current) move(e.clientX) }}
        onPointerUp={() => { dragging.current = false }}>
        <Pic src={beforeAfter.after.src} alt={beforeAfter.after.alt} sizes="(max-width: 800px) 100vw, 520px" />
        <div className="ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Pic src={beforeAfter.before.src} alt={beforeAfter.before.alt} sizes="(max-width: 800px) 100vw, 520px" />
        </div>
        <span className="ba-label ba-label-before">Antes</span>
        <span className="ba-label ba-label-after">Depois</span>
        <div className="ba-handle" style={{ left: `${pos}%` }} aria-hidden="true"><span><ChevronLeft size={16} /><ChevronRight size={16} /></span></div>
        <input className="ba-range" type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))} aria-label="Comparar antes e depois da limpeza" />
      </div>
      <figcaption>{beforeAfter.caption}<small>Arraste para comparar</small></figcaption>
    </figure>
  )
}

function WorkGallery() {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const moveTo = useCallback((i: number) => setOpen(i), [])
  return (
    <section className="work-gallery section-pad" id="galeria">
      <div className="container">
        <div className="gallery-heading-row">
          <SectionHeading eyebrow="Espaços cuidados" title="O cuidado também se vê" description="Alguns espaços e detalhes de limpeza da Toque de Limpezas. Toque numa fotografia para a ver em tamanho maior." />
          <span className="gallery-note">Fotografias da Toque de Limpezas</span>
        </div>
        <div className="photo-grid">
          {gallery.map((shot, i) => (
            // flex-grow = largura / altura: numa linha, todas ficam com a mesma altura e nenhuma é cortada.
            <figure className={`photo-tile tile-${shot.area}`} key={shot.src} style={{ ['--ratio' as string]: shot.width / shot.height }}>
              <button type="button" className="photo-open" onClick={() => setOpen(i)} aria-label={`Ver em tamanho maior: ${shot.caption}`}
                style={{ aspectRatio: `${shot.width} / ${shot.height}` }}>
                <Pic src={shot.src} alt={shot.alt} sizes="(max-width: 800px) 100vw, 60vw" />
                <span className="photo-zoom" aria-hidden="true"><Expand size={16} /></span>
              </button>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="before-after-row">
          <div className="before-after-copy">
            <span className="eyebrow"><span className="eyebrow-line" />Antes e depois</span>
            <h3>A diferença está nos detalhes.</h3>
            <p>Um exemplo real de um trabalho da Toque de Limpezas: o interior de um micro-ondas antes e depois da limpeza. Arraste a barra para comparar.</p>
            <a className="button button-gold" href={whatsappUrl('Olá! Vi o vosso trabalho no site e gostaria de pedir um orçamento.')} target="_blank" rel="noreferrer">Pedir orçamento <ArrowUpRight size={16} /></a>
          </div>
          <BeforeAfterSlider />
        </div>
      </div>
      {open !== null && <Lightbox shots={gallery} index={open} onClose={close} onMove={moveTo} />}
    </section>
  )
}

const steps = [
  { title: 'Entre em contacto', description: 'Envie-nos uma mensagem e indique o serviço de limpeza de que necessita.', icon: MessageCircle },
  { title: 'Explique o que precisa', description: 'Partilhe as características do espaço e os detalhes importantes para o orçamento.', icon: House },
  { title: 'Receba o orçamento', description: 'Analisamos o seu pedido e apresentamos uma proposta adequada.', icon: BadgeCheck },
  { title: 'Combine o serviço', description: 'Após aceitar a proposta, combinamos os detalhes e a realização da limpeza.', icon: Clock3 },
]

function Process() {
  return <section className="process section-pad" id="processo"><div className="container"><SectionHeading eyebrow="Como funciona" title="Simples, rápido e sem complicações" description="Um processo próximo e claro, do primeiro contacto à limpeza." centered /><div className="steps-grid">{steps.map((step, index) => { const Icon = step.icon; return <article className="step-card" key={step.title}><div className="step-top"><span className="step-number">0{index + 1}</span><span className="step-icon"><Icon size={21} strokeWidth={1.55} /></span></div><h3>{step.title}</h3><p>{step.description}</p>{index < steps.length - 1 && <span className="step-connector" aria-hidden="true" />}</article> })}</div>
      <div className="process-cta"><div><span className="eyebrow"><span className="eyebrow-line" /> Estamos aqui para ajudar</span><h3>Precisa de ajuda com a limpeza do seu espaço?</h3></div><a className="button button-gold" href={whatsappUrl('Olá! Preciso de ajuda com a limpeza do meu espaço. Gostaria de pedir um orçamento.')} target="_blank" rel="noreferrer">Peça o seu orçamento <ArrowUpRight size={16} /></a></div></div></section>
}

// O pedido é enviado por WhatsApp: o formulário monta a mensagem (texto simples) e abre a conversa.
// O site não guarda nem envia os dados para nenhum servidor.
export function buildWhatsappRequest(data: { nome: string; contacto: string; servico: string; localidade?: string; mensagem: string }) {
  const lines = [
    'Olá! Gostaria de pedir um orçamento à Toque de Limpezas.',
    '',
    `Nome: ${data.nome.trim()}`,
    `Contacto: ${data.contacto.trim()}`,
    `Serviço: ${data.servico.trim()}`,
  ]
  if (data.localidade?.trim()) lines.push(`Localidade: ${data.localidade.trim()}`)
  lines.push('', 'Detalhes:', data.mensagem.trim())
  return lines.join('\n')
}

function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const d = new FormData(form)
    const text = buildWhatsappRequest({
      nome: String(d.get('nome') ?? ''), contacto: String(d.get('contacto') ?? ''), servico: String(d.get('servico') ?? ''),
      localidade: String(d.get('localidade') ?? ''), mensagem: String(d.get('mensagem') ?? ''),
    })
    const url = whatsappUrl(text)
    // Aberto no próprio clique (senão o browser bloqueia a janela). No telemóvel abre a app do WhatsApp.
    // Sem 'noopener' no window.open (com ele o browser devolve sempre null); a ligação ao site é cortada a seguir.
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
    setSent(true)
  }

  return <form className="contact-form" name="pedido-orcamento" onSubmit={handleSubmit} noValidate={false}>
    <div className="form-row"><label><span className="label-text">O seu nome <b>*</b></span><input name="nome" type="text" autoComplete="name" placeholder="Como se chama?" required /></label><label><span className="label-text">Telemóvel ou email <b>*</b></span><input name="contacto" type="text" autoComplete="tel" inputMode="text" placeholder="Como podemos responder?" required /></label></div>
    <div className="form-row"><label><span className="label-text">Serviço pretendido <b>*</b></span><span className="select-wrap"><select name="servico" defaultValue="" required><option value="" disabled>Escolha um serviço</option>{services.map(service => <option key={service.title} value={service.title}>{service.title}</option>)}<option value="Outro tipo de limpeza">Outro tipo de limpeza</option></select><ChevronDown size={16} aria-hidden="true" /></span></label><label><span className="label-text">Localidade</span><input name="localidade" type="text" autoComplete="address-level2" placeholder="A sua zona" /></label></div>
    <label><span className="label-text">Conte-nos um pouco mais <b>*</b></span><textarea name="mensagem" rows={4} placeholder="Descreva o espaço e aquilo de que precisa..." required /></label>
    <label className="consent"><input name="consentimento" type="checkbox" value="aceite" required /><span>Li e aceito o tratamento dos meus dados para resposta a este pedido, conforme a <Link href="/politica-de-privacidade">Política de Privacidade</Link>. <b>*</b></span></label>
    {sent && <p className="form-feedback success-feedback" role="status"><Check size={17} /> A mensagem foi preparada no WhatsApp. Para concluir, carregue em enviar na conversa.</p>}
    <div className="form-submit-row"><button className="button button-dark" type="submit"><MessageCircle size={17} /> Enviar pedido por WhatsApp</button><span>O pedido é enviado pelo WhatsApp para {business.whatsappDisplay}. O site não guarda os seus dados.</span></div>
  </form>
}

function Contact() {
  return <section className="contact section-pad" id="contactos"><div className="container"><div className="contact-top"><SectionHeading eyebrow="Fale connosco" title="Vamos cuidar do seu espaço?" description="Peça um orçamento gratuito e sem compromisso. Conte-nos o que precisa e entraremos em contacto consigo." /><div className="contact-whatsapp-card"><span className="whatsapp-icon"><MessageCircle size={20} /></span><div><small>Prefere uma resposta rápida?</small><a href={whatsappUrl('Olá! Gostaria de solicitar um orçamento para um serviço da Toque de Limpezas.')} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15} /></a><span>{business.whatsappDisplay}</span></div></div></div><div className="contact-panel"><div className="contact-details"><span className="eyebrow"><span className="eyebrow-line" /> Um espaço mais cuidado começa aqui</span><h3>Conte-nos o que precisa.</h3><p>Partilhe alguns detalhes e prepararemos uma proposta ajustada ao seu espaço.</p><div className="contact-detail-row"><span className="detail-icon"><MessageCircle size={17} /></span><div><small>WhatsApp</small><a href={whatsappUrl('Olá! Gostaria de solicitar um orçamento para um serviço da Toque de Limpezas.')} target="_blank" rel="noreferrer">{business.whatsappDisplay}</a></div></div><div className="contact-detail-row"><span className="detail-icon"><Mail size={17} /></span><div><small>Email</small><a href={`mailto:${business.email}`}>{business.email}</a></div></div><div className="contact-detail-row"><span className="detail-icon"><Building2 size={17} /></span><div><small>Disponibilidade na sua zona</small><span>Contacte-nos para confirmar a disponibilidade na sua zona.</span></div></div><div className="contact-decor" aria-hidden="true"><Sparkles size={74} strokeWidth={0.7} /></div></div><div className="contact-form-wrap"><ContactForm /></div></div></div></section>
}

function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Brand inverse /><p>Um toque de cuidado para espaços mais limpos, agradáveis e acolhedores.</p></div><div className="footer-links"><span>Explore</span>{navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div><div className="footer-contact"><span>Fale connosco</span><a href={whatsappUrl('Olá! Gostaria de falar com a Toque de Limpezas.')} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a><strong>{business.whatsappDisplay}</strong><a className="footer-email" href={`mailto:${business.email}`}>{business.email}</a><Link href="/politica-de-privacidade">Política de Privacidade</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name}. Todos os direitos reservados.</span><span>Feito com cuidado.</span></div></div></footer>
}

export default function CleaningSite() {
  return <><DemoBanner /><Header /><main><Hero /><Services /><About /><WorkGallery /><Process /><Contact /></main><Footer /><a className="floating-whatsapp" href={whatsappUrl('Olá! Gostaria de solicitar um orçamento para um serviço da Toque de Limpezas.')} target="_blank" rel="noreferrer" aria-label="Contactar a Toque de Limpezas pelo WhatsApp"><MessageCircle size={22} /><span>Fale connosco</span></a></>
}
