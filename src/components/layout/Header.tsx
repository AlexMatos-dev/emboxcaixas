import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { Menu, X, Truck, Shield, HeadphonesIcon, ArrowRight, Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Início', href: 'inicio' },
  { name: 'Empresa', href: 'empresa' },
  { name: 'Produtos', href: 'produtos' },
  { name: 'Diferenciais', href: 'diferenciais' },
  { name: 'Contato', href: 'contato' },
]

const trustIndicators = [
  { icon: Truck, label: 'Entrega para todo Brasil' },
  { icon: Shield, label: 'Qualidade garantida' },
  { icon: HeadphonesIcon, label: 'Atendimento especializado' },
]

const buttonStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
const buttonVariants = {
  outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#128C7E] focus:ring-[#25D366] shadow-sm',
}
const buttonSizes = {
  sm: 'px-4 py-2 text-sm gap-2',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-3',
}

interface HeaderProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 dark:bg-neutral-950/95 backdrop-blur-sm shadow-sm border-b border-neutral-100 dark:border-neutral-800'
          : 'bg-transparent'
      )}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Navegação principal">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <div className="flex items-center gap-8 lg:gap-12">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-primary-700 hover:text-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg p-1 -ml-1"
              aria-label="EmBox - Voltar ao início"
            >
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="EmBox"
                className="h-12 w-auto object-contain"
              />
            </button>

            <div className="hidden lg:flex items-center gap-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  spy={true}
                  className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors relative py-2"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 origin-bottom-right scale-x-0 transition-transform duration-300 group-hover:origin-bottom-left group-hover:scale-x-100" />
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-6 text-sm text-neutral-500">
              {trustIndicators.map(({ icon: Icon, label }, index) => (
                <div key={index} className="flex items-center gap-1.5">
                  <Icon className="w-4 h-4 text-primary-600" aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="contato"
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                className={`${buttonStyles} ${buttonVariants.outline} ${buttonSizes.sm}`}
              >
                Entrar em contato
              </Link>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonStyles} ${buttonVariants.whatsapp} ${buttonSizes.sm}`}
              >
                Solicitar orçamento
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 hover:text-primary-600 transition-colors"
              aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              title={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            >
              {theme === 'dark'
                ? <Sun className="w-5 h-5" aria-hidden="true" />
                : <Moon className="w-5 h-5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="lg:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 hover:text-primary-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            'lg:hidden overflow-hidden transition-all duration-300 ease-in-out',
            isMobileMenuOpen
              ? 'visible max-h-[40rem] opacity-100'
              : 'invisible max-h-0 opacity-0'
          )}
          role="navigation"
          aria-label="Menu mobile"
        >
          <div className="py-6 space-y-4 border-t border-neutral-100">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-2 py-3 text-base font-medium text-neutral-700 hover:text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3 border-t border-neutral-100">
              <Link
                to="contato"
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`${buttonStyles} ${buttonVariants.outline} ${buttonSizes.md} w-full justify-center block`}
              >
                Entrar em contato
              </Link>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`${buttonStyles} ${buttonVariants.whatsapp} ${buttonSizes.md} w-full justify-center block`}
              >
                Solicitar orçamento
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}