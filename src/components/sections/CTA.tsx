import { PatternOverlay } from '@/components/ui'

const buttonStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
const buttonVariants = {
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#128C7E] focus:ring-[#25D366] shadow-sm',
}
const buttonSizes = {
  lg: 'px-8 py-4 text-lg gap-3',
}

export function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-neutral-950" aria-labelledby="cta-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center relative">
          <PatternOverlay variant="dots" opacity={0.02} color="#ffffff" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 via-transparent to-primary-600/10" aria-hidden="true" />

          <div className="relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/20 text-primary-300 text-sm font-medium mb-6 border border-primary-500/30">
              Chamada comercial
            </span>
            <h2 id="cta-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Sua pizzaria merece uma embalagem
              <br />
              <span className="text-primary-300">à altura da sua marca.</span>
            </h2>
            <p className="text-lg text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Não deixe sua pizza chegar na casa do cliente em uma embalagem qualquer.
              Invista na apresentação que sua marca merece e conquiste mais clientes fiéis.
            </p>
            <a
              href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Minha%20pizzaria%20merece%20uma%20embalagem%20%C3%A0%20altura%20da%20minha%20marca.%20Quero%20falar%20com%20a%20EmBox."
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles} ${buttonVariants.whatsapp} ${buttonSizes.lg} w-full sm:w-auto`}
            >
              Fale com a EmBox
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}