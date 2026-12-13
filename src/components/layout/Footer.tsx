import { Link } from 'react-scroll'
import { Truck, Shield, Headphones, Users, Image, Briefcase, MessageCircle, MapPin, Phone, Mail } from 'lucide-react'

const footerLinks = {
  navegacao: [
    { name: 'Início', href: 'inicio' },
    { name: 'Empresa', href: 'empresa' },
    { name: 'Produtos', href: 'produtos' },
    { name: 'Diferenciais', href: 'diferenciais' },
    { name: 'Contato', href: 'contato' },
  ],
  produtos: [
    { name: 'Caixas Tradicionais', href: 'produtos' },
    { name: 'Caixas Sextavadas', href: 'produtos' },
    { name: 'Embalagens Personalizadas', href: 'produtos' },
    { name: 'Outros Modelos', href: 'produtos' },
  ],
  empresa: [
    { name: 'Quem Somos', href: 'empresa' },
    { name: 'Nossos Diferenciais', href: 'diferenciais' },
    { name: 'Solicitar Orçamento', href: 'contato' },
    { name: 'Trabalhe Conosco', href: 'mailto:contato@embox.com.br?subject=Trabalhe%20conosco' },
  ],
}

const trustIndicators = [
  { icon: Truck, label: 'Entrega para todo Brasil' },
  { icon: Shield, label: 'Qualidade garantida' },
  { icon: Headphones, label: 'Atendimento especializado' },
]

const socialLinks = [
  { icon: Users, href: 'https://www.facebook.com/embox', label: 'Facebook' },
  { icon: Image, href: 'https://www.instagram.com/embox', label: 'Instagram' },
  { icon: Briefcase, href: 'https://www.linkedin.com/company/embox', label: 'LinkedIn' },
  { icon: MessageCircle, href: 'https://wa.me/5511999999999', label: 'WhatsApp' },
]

const contactInfo = [
  { icon: MapPin, label: 'Endereço', value: 'São Paulo - SP, Brasil' },
  { icon: Phone, label: 'Telefone', value: '(11) 99999-9999' },
  { icon: Mail, label: 'E-mail', value: 'contato@embox.com.br' },
]

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-6">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-white hover:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg p-1"
              aria-label="EmBox - Voltar ao início"
            >
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="EmBox"
                className="h-16 w-auto object-contain"
              />
            </button>
            <p className="text-neutral-400 text-base leading-relaxed max-w-xs">
              Fabricante especializado em embalagens para pizzarias. Qualidade, personalização e compromisso com a sua marca.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-neutral-800 text-neutral-400 hover:bg-primary-600 hover:text-white transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav className="space-y-4" aria-label="Navegação">
            <h3 className="font-semibold text-white">Navegação</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.navegacao.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    spy={true}
                    className="text-neutral-400 hover:text-primary-300 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-4" aria-label="Produtos">
            <h3 className="font-semibold text-white">Produtos</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.produtos.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    spy={true}
                    className="text-neutral-400 hover:text-primary-300 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="space-y-4" aria-label="Empresa">
            <h3 className="font-semibold text-white">Empresa</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith('mailto:') ? (
                    <a href={link.href} className="text-neutral-400 hover:text-primary-300 transition-colors">
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      smooth={true}
                      duration={500}
                      offset={-80}
                      spy={true}
                      className="text-neutral-400 hover:text-primary-300 transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 lg:mt-16 pt-8 lg:pt-12 border-t border-neutral-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold text-white">Confie na EmBox</h3>
              <ul className="space-y-3" role="list">
                {trustIndicators.map(({ icon: Icon, label }, index) => (
                  <li key={index} className="flex items-center gap-3 text-neutral-400">
                    <Icon className="w-5 h-5 text-primary-400 flex-shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-white">Contato</h3>
              <ul className="space-y-3" role="list">
                {contactInfo.map(({ icon: Icon, label, value }, index) => (
                  <li key={index} className="flex items-start gap-3 text-neutral-400">
                    <Icon className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider">{label}</span>
                      <p className="text-base">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-white">Solicite seu orçamento</h3>
              <p className="text-neutral-400 text-sm">
                Atendimento rápido via WhatsApp. Resposta em até 2 horas úteis.
              </p>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white font-medium rounded-lg hover:bg-[#128C7E] transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-neutral-500 text-sm">
              © {currentYear} EmBox. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-neutral-500">
              <span>Política de Privacidade</span>
              <span>Termos de Uso</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}