import { CheckCircle, Package, Heart, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui'

const values = [
  {
    icon: Package,
    title: 'Especialização no segmento',
    description: 'Focamos exclusivamente em embalagens para pizzarias, entendendo as necessidades específicas do seu negócio.',
  },
  {
    icon: Heart,
    title: 'Compromisso com a qualidade',
    description: 'Matérias-primas selecionadas e processos rigorosos garantem embalagens que protegem e valorizam seu produto.',
  },
  {
    icon: Sparkles,
    title: 'Personalização completa',
    description: 'Desenvolvemos embalagens com a identidade visual da sua pizzaria, fortalecendo sua marca a cada entrega.',
  },
  {
    icon: CheckCircle,
    title: 'Atendimento consultivo',
    description: 'Nossa equipe entende seu negócio e indica as melhores soluções para seu volume e perfil de cliente.',
  },
]

export function About() {
  return (
    <section id="empresa" className="py-20 lg:py-32 bg-white" aria-labelledby="about-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-4">
            Quem somos
          </span>
          <h2 id="about-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 mb-6">
            Fabricante de embalagens
            <br />
            <span className="text-primary-600">especialista em pizzarias</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            A EmBox nasceu da necessidade de pizzarias que buscam embalagens à altura da qualidade de seus produtos.
            Somos especialistas em desenvolver caixas e embalagens que protegem, apresentam e valorizam sua marca.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 opacity-50" aria-hidden="true" />
              <div className="relative h-full flex items-center justify-center">
                <svg
                  className="w-3/4 h-3/4 text-primary-200"
                  viewBox="0 0 200 150"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect x="10" y="10" width="180" height="130" rx="8" stroke="currentColor" strokeWidth="3" fill="url(#factoryGradient)" />
                  <path d="M40 50h120M40 70h120M40 90h80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                  <rect x="80" y="20" width="40" height="30" rx="4" fill="currentColor" opacity="0.3" />
                  <circle cx="100" cy="35" r="8" fill="currentColor" opacity="0.2" />
                  <defs>
                    <linearGradient id="factoryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                </svg>
                <p className="absolute bottom-4 text-center text-sm text-neutral-500 px-4">Fábrica EmBox - Produção própria</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-neutral-600 leading-relaxed text-lg">
              Com produção própria e foco total no segmento de pizzarias, a EmBox oferece soluções completas:
              desde caixas tradicionais e sextavadas até embalagens 100% personalizadas com a identidade visual do seu negócio.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Entendemos que a embalagem é o primeiro contato físico do cliente com sua marca. Por isso, cada detalhe importa:
              a resistência do papel, a qualidade da impressão, o fechamento perfeito e a apresentação impecável.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {values.map((value, index) => (
                <Card key={index} variant="outlined" padding="md" className="hover:border-primary-200 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 p-3 rounded-lg bg-primary-100 text-primary-600">
                      <value.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">{value.title}</h3>
                      <p className="text-sm text-neutral-600">{value.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}