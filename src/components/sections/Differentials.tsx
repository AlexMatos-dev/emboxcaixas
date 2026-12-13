import { Palette, Shield, Truck, HeadphonesIcon, Sparkles, Award, Users, Leaf } from 'lucide-react'
import { Card, PatternOverlay } from '@/components/ui'

const differentials = [
  {
    icon: Palette,
    title: 'Personalização completa',
    description: 'Desenvolvemos embalagens com a identidade visual da sua pizzaria: logo, cores, padrões e acabamentos exclusivos que fortalecem sua marca a cada entrega.',
    highlight: 'Sua marca em destaque',
  },
  {
    icon: Award,
    title: 'Apresentação profissional',
    description: 'Impressão de alta definição, acabamentos premium (verniz, laminação, hot stamping) e estrutura que mantém a pizza perfeita do forno à mesa do cliente.',
    highlight: 'Qualidade visual superior',
  },
  {
    icon: Sparkles,
    title: 'Valorização da identidade visual',
    description: 'Transformamos sua embalagem em peça de marketing: cada caixa leva sua marca para a casa do cliente, gerando reconhecimento e fidelização.',
    highlight: 'Marketing na entrega',
  },
  {
    icon: HeadphonesIcon,
    title: 'Atendimento comercial dedicado',
    description: 'Equipe especializada no segmento de pizzarias para entender seu volume, perfil de cliente e indicar a melhor solução custo-benefício.',
    highlight: 'Consultoria especializada',
  },
  {
    icon: Users,
    title: 'Soluções para pizzarias',
    description: 'Portfólio pensado para a realidade do seu negócio: caixas tradicionais, sextavadas, calzones, sobremesas, porta-talheres e sacolas térmicas.',
    highlight: 'Linha completa',
  },
  {
    icon: Truck,
    title: 'Logística para todo Brasil',
    description: 'Entregamos em todo território nacional com prazos competitivos e embalagens protegidas para chegar em perfeitas condições na sua pizzaria.',
    highlight: 'Entrega nacional',
  },
  {
    icon: Shield,
    title: 'Qualidade garantida',
    description: 'Matérias-primas certificadas, controle de qualidade em cada lote e estrutura reforçada que evita vazamentos, amassados e reclamações.',
    highlight: 'Zero reclamações',
  },
  {
    icon: Leaf,
    title: 'Opções sustentáveis',
    description: 'Linhas com papéis reciclados, certificados FSC e tintas à base d\'água para pizzarias que valorizam responsabilidade ambiental.',
    highlight: 'Eco-friendly',
  },
]

export function Differentials() {
  return (
    <section id="diferenciais" className="py-20 lg:py-32 bg-white" aria-labelledby="differentials-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-4">
            Nossos diferenciais
          </span>
          <h2 id="differentials-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 mb-6">
            Por que pizzarias
            <br />
            <span className="text-primary-600">escolhem a EmBox</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Mais que embalagens, entregamos soluções que valorizam sua marca e facilitam sua operação.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {differentials.map((diff, index) => (
            <Card
              key={index}
              variant="outlined"
              padding="lg"
              className="hover:border-primary-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="p-4 rounded-xl bg-primary-50 text-primary-600 mb-5 w-fit group-hover:bg-primary-100 transition-colors">
                <diff.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-medium mb-3 block">
                  {diff.highlight}
                </span>
                <h3 className="font-semibold text-neutral-900 mb-2">{diff.title}</h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">{diff.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-16 lg:mt-20">
          <Card variant="elevated" padding="lg" className="bg-primary-600 text-white relative overflow-hidden">
            <PatternOverlay variant="dots" opacity={0.03} color="#ffffff" />
            <div className="relative max-w-3xl">
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                Pronto para valorizar sua marca?
              </h3>
              <p className="text-primary-100 text-lg mb-8 leading-relaxed">
                Converse com nossa equipe comercial e descubra a embalagem ideal para sua pizzaria.
                Atendimento rápido, orçamento sem compromisso e amostras grátis.
              </p>
              <a
                href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20sobre%20embalagens%20para%20minha%20pizzaria%20-%20EmBox"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
              >
                Falar com a EmBox no WhatsApp
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.69 22.69 0 01-4.803-1.254 22.71 22.71 0 01-2.956-3.496c-.376-.637-.597-1.42-.597-2.263 0-1.646 1.255-2.882 1.632-3.46.487-.736 1.107-1.806 1.165-1.893.068-.097.31-.274.49-.555.273-.408.52-.836.688-1.095.149-.224.075-.442-.126-.615-.201-.173-.756-.757-1.005-1.254-.31-.597-.31-1.139-.31-1.214 0-.085.085-.198.174-.371.149-.306.688-1.475 1.35-3.074.577-1.395 1.42-2.807 2.946-4.12 1.237-1.07 2.614-1.77 4.365-1.81 1.328-.032 2.748.236 3.842 1.083 1.093.847 1.747 2.123 1.94 2.693.173.51-.01.915-.05 1.076-.075.272-.31.625-.768 1.005-.448.371-1.176 1.082-1.76 1.914-.584.83-1.028 1.776-1.028 2.946 0 1.338.915 2.65 2.347 3.295.833.376 1.88.597 3.238.72 1.15.11 2.538.05 3.36-.29 1.005-.415 1.747-1.213 2.02-1.772.273-.558.273-1.105.273-1.394 0-.198-.074-.385-.224-.555-.149-.173-.453-.235-.767-.235-.125 0-.249.012-.374.124" />
                </svg>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}