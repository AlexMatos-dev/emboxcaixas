import { Link } from 'react-scroll'
import { ArrowRight, Truck, Shield, HeadphonesIcon } from 'lucide-react'
import { PatternOverlay } from '@/components/ui'

const buttonStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
const buttonVariants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm',
  outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
}
const buttonSizes = {
  sm: 'px-4 py-2 text-sm gap-2',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-3',
}

const stats = [
  { value: '15+', label: 'Anos de experiência' },
  { value: '500+', label: 'Clientes atendidos' },
  { value: '100%', label: 'Personalizável' },
  { value: 'Brasil', label: 'Entrega nacional' },
]

const trustIndicators = [
  { icon: Truck, label: 'Entrega para todo Brasil' },
  { icon: Shield, label: 'Qualidade garantida' },
  { icon: HeadphonesIcon, label: 'Atendimento especializado' },
]

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-50" aria-labelledby="hero-title">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-neutral-50" aria-hidden="true" />
      <PatternOverlay variant="dots" opacity={0.03} color="#3b82f6" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-6 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Especialistas em embalagens para pizzarias
            </div>

            <h1
              id="hero-title"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-950 leading-tight mb-6 animate-slide-up"
            >
              A embalagem certa
              <br />
              <span className="text-primary-600">valoriza sua marca.</span>
            </h1>

            <p className="text-lg sm:text-xl text-neutral-600 mb-8 max-w-xl animate-slide-up" style={{ animationDelay: '100ms' }}>
              A EmBox fabrica caixas e embalagens personalizadas para pizzarias que valorizam a apresentação.
              Qualidade, design e proteção para sua pizza chegar perfeita ao cliente.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <Link
                to="contato"
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                className={`${buttonStyles} ${buttonVariants.primary} ${buttonSizes.lg} w-full sm:w-auto`}
              >
                Solicitar orçamento
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link
                to="produtos"
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                className={`${buttonStyles} ${buttonVariants.outline} ${buttonSizes.lg} w-full sm:w-auto`}
              >
                Conheça nossos produtos
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 animate-slide-up" style={{ animationDelay: '300ms' }}>
              {trustIndicators.map(({ icon: Icon, label }, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-neutral-600">
                  <div className="p-2 rounded-lg bg-primary-50 text-primary-600">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="relative aspect-[4/3] max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl blur-2xl opacity-50" aria-hidden="true" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white border border-neutral-100">
                <div className="aspect-[4/3] bg-gradient-to-br from-neutral-100 via-neutral-50 to-primary-50 flex items-center justify-center relative">
                  <PatternOverlay variant="grid" opacity={0.04} color="#3b82f6" />
                  <div className="relative z-10 text-center p-8">
                    <svg
                      className="mx-auto mb-4 text-primary-200"
                      width="120"
                      height="100"
                      viewBox="0 0 120 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path d="M10 80L25 30L95 30L110 80H10Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" fill="url(#boxGradient)" />
                      <path d="M35 30V15C35 10 39 6 44 6H76C81 6 85 10 85 15V30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M50 15L50 5" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                      <path d="M50 30L50 50" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                      <defs>
                        <linearGradient id="boxGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
                          <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <p className="text-neutral-500 text-sm font-medium">Ilustração: Caixa de pizza EmBox</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-primary-100 text-primary-600">
                    <Shield className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Proteção total</p>
                    <p className="text-sm text-neutral-500">Sua pizza chega intacta</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4 border border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-primary-100 text-primary-600">
                    <Truck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Entrega rápida</p>
                    <p className="text-sm text-neutral-500">Para todo o Brasil</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 lg:mt-28 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-white/50 backdrop-blur-sm border border-neutral-100 hover:border-primary-200 transition-colors"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-primary-600 mb-1">{stat.value}</div>
              <div className="text-sm text-neutral-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}