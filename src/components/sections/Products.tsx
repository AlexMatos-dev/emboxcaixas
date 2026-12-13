import { useState } from 'react'
import { Package, Box, Tag, Sparkles, ArrowRight, Check } from 'lucide-react'
import { Card, PatternOverlay } from '@/components/ui'
import { cn } from '@/lib/utils'

const buttonStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
const buttonVariants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-sm',
  secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 focus:ring-neutral-500 border border-neutral-200',
  outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#128C7E] focus:ring-[#25D366] shadow-sm',
}
const buttonSizes = {
  sm: 'px-4 py-2 text-sm gap-2',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-3',
}

const productCategories = [
  {
    id: 'tradicionais',
    name: 'Caixas Tradicionais',
    icon: Box,
    description: 'Modelos clássicos quadrados, resistentes e funcionais para o dia a dia da pizzaria.',
    features: ['Papel kraft ou branco', 'Micro-ondulados resistentes', 'Tamanhos: 8", 10", 12", 14", 16"', 'Fechamento seguro'],
  },
  {
    id: 'sextavadas',
    name: 'Caixas Sextavadas',
    icon: Package,
    description: 'Design hexagonal diferenciado que agrega valor visual e destaca sua marca na entrega.',
    features: ['Formato exclusivo', 'Maior área de branding', 'Estrutura reforçada', 'Tamanhos padrão e especial'],
  },
  {
    id: 'personalizadas',
    name: 'Embalagens Personalizadas',
    icon: Tag,
    description: 'Sua marca em destaque: impressão de alta qualidade com sua logo, cores e identidade visual.',
    features: ['Impressão flexográfica/offset', 'Até 4 cores + verniz', 'Design exclusivo', 'Quantidades flexíveis'],
  },
  {
    id: 'outros',
    name: 'Outros Modelos',
    icon: Sparkles,
    description: 'Linha completa de embalagens complementares para sua operação de delivery e take-away.',
    features: ['Caixas para calzone', 'Embalagens para sobremesas', 'Porta-talheres', 'Sacos térmicos'],
  },
]

const productDetails: Record<string, Array<{ name: string; description: string; sizes: string }>> = {
  tradicionais: [
    { name: 'Caixa Pizza 8"', description: 'Ideal para pizzas individuais e brotinhos', sizes: '20x20x4 cm' },
    { name: 'Caixa Pizza 10"', description: 'Tamanho padrão para pizzas médias', sizes: '25x25x4 cm' },
    { name: 'Caixa Pizza 12"', description: 'O mais vendido para pizzas grandes', sizes: '30x30x4 cm' },
    { name: 'Caixa Pizza 14"', description: 'Para pizzas tamanho família', sizes: '35x35x4 cm' },
    { name: 'Caixa Pizza 16"', description: 'Extra grande para pizzas gigantes', sizes: '40x40x4 cm' },
  ],
  sextavadas: [
    { name: 'Sextavada 10"', description: 'Formato hexagonal para pizzas médias', sizes: 'Diâmetro 25 cm' },
    { name: 'Sextavada 12"', description: 'O formato diferenciado mais pedido', sizes: 'Diâmetro 30 cm' },
    { name: 'Sextavada 14"', description: 'Grande destaque visual na entrega', sizes: 'Diâmetro 35 cm' },
    { name: 'Sextavada Premium', description: 'Papel especial com acabamento premium', sizes: 'Diâmetro 30 cm' },
  ],
  personalizadas: [
    { name: 'Personalizada Tradicional', description: 'Caixa quadrada com sua marca', sizes: 'Todos os tamanhos' },
    { name: 'Personalizada Sextavada', description: 'Hexagonal com impressão total', sizes: 'Todos os tamanhos' },
    { name: 'Personalizada Premium', description: 'Papel couché + verniz localizado', sizes: 'Sob consulta' },
    { name: 'Kit Marca Completo', description: 'Caixa + sacola + porta-talheres', sizes: 'Conjunto coordenado' },
  ],
  outros: [
    { name: 'Caixa Calzone', description: 'Formato retangular para calzones', sizes: '25x15x5 cm' },
    { name: 'Caixa Sobremesa', description: 'Para doces, brownie, pudim', sizes: '15x15x5 cm' },
    { name: 'Porta-talheres Personalizado', description: 'Com logo da pizzaria', sizes: 'Padrão' },
    { name: 'Saco Térmico', description: 'Mantém temperatura na entrega', sizes: 'P, M, G' },
  ],
}

export function Products() {
  const [activeCategory, setActiveCategory] = useState('tradicionais')

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId)
  }

  const activeProducts = productDetails[activeCategory] || []
  const activeCategoryData = productCategories.find(c => c.id === activeCategory)

  return (
    <section id="produtos" className="py-20 lg:py-32 bg-neutral-50" aria-labelledby="products-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-4">
            Nossos produtos
          </span>
          <h2 id="products-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 mb-6">
            Embalagens desenvolvidas
            <br />
            <span className="text-primary-600">para pizzarias</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Quatro categorias completas para atender sua pizzaria do delivery ao salão.
            Todas com qualidade EmBox e opção de personalização.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-10">
          {productCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={cn(
                'relative p-6 rounded-xl text-left transition-all duration-300 border-2',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                activeCategory === category.id
                  ? 'bg-white border-primary-500 shadow-lg'
                  : 'bg-white border-neutral-200 hover:border-primary-200 hover:shadow-md'
              )}
              role="tab"
              aria-selected={activeCategory === category.id}
              aria-controls={`panel-${category.id}`}
              id={`tab-${category.id}`}
            >
              <div className="p-3 rounded-lg bg-primary-100 text-primary-600 mb-4 w-fit">
                <category.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">{category.name}</h3>
              <p className="text-sm text-neutral-600">{category.description}</p>
              {activeCategory === category.id && (
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary-600 rotate-45" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>

        <div
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="animate-fade-in"
        >
          {activeCategoryData && (
            <div className="mb-8 p-6 rounded-xl bg-white border border-neutral-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 rounded-lg bg-primary-100 text-primary-600">
                  <activeCategoryData.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">{activeCategoryData.name}</h3>
                  <p className="text-neutral-600 mb-4">{activeCategoryData.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {activeCategoryData.features.map((feature, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm border border-primary-100"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeProducts.map((product, index) => (
              <Card key={`${activeCategory}-${index}`} variant="elevated" padding="lg" className="flex flex-col hover:shadow-xl transition-shadow">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center mb-4 relative overflow-hidden">
                  <PatternOverlay variant="dots" opacity={0.03} color="#3b82f6" />
                  <svg
                    className="w-20 h-20 text-primary-200 relative z-10"
                    viewBox="0 0 80 70"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 60L20 20L60 20L70 60H10Z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      fill="url(#productGradient)"
                    />
                    <path
                      d="M25 20V10C25 7 28 4 32 4H48C52 4 55 7 55 10V20"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M40 10L40 0" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                    <path d="M40 20L40 35" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                    <defs>
                      <linearGradient id="productGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0.03" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute bottom-3 right-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-neutral-600">
                    {product.sizes}
                  </span>
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="font-semibold text-neutral-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-neutral-600 mb-4 flex-1">{product.description}</p>
                  <a
                    href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Olá! Gostaria de solicitar orçamento para: ${product.name} - EmBox`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonStyles} ${buttonVariants.outline} ${buttonSizes.md} w-full justify-center`}
                  >
                    Solicitar orçamento
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20todos%20os%20modelos%20de%20embalagens%20dispon%C3%ADveis%20-%20EmBox"
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles} ${buttonVariants.secondary} ${buttonSizes.lg}`}
            >
              Ver todos os modelos no WhatsApp
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}