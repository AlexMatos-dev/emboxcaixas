import { useState, type FormEvent } from 'react'
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Button, Input, Textarea, Card } from '@/components/ui'

interface FormData {
  nome: string
  pizzaria: string
  telefone: string
  email: string
  mensagem: string
}

interface FormErrors {
  nome?: string
  pizzaria?: string
  telefone?: string
  email?: string
  mensagem?: string
}

const initialFormData: FormData = {
  nome: '',
  pizzaria: '',
  telefone: '',
  email: '',
  mensagem: '',
}

const initialErrors: FormErrors = {}

export function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>(initialErrors)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório'
    }

    if (!formData.pizzaria.trim()) {
      newErrors.pizzaria = 'Nome da pizzaria é obrigatório'
    }

    const phone = formData.telefone.trim()
    const phoneDigits = phone.replace(/\D/g, '')
    if (!phone) {
      newErrors.telefone = 'Telefone é obrigatório'
    } else if (!/^[\d\s()+-]+$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 13) {
      newErrors.telefone = 'Telefone inválido'
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'E-mail inválido'
    }

    if (!formData.mensagem.trim()) {
      newErrors.mensagem = 'Mensagem é obrigatória'
    } else if (formData.mensagem.trim().length < 10) {
      newErrors.mensagem = 'Mensagem muito curta (mínimo 10 caracteres)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) return

    setSubmitStatus('idle')

    const message = [
      'Novo orçamento - EmBox:',
      '',
      `Nome: ${formData.nome}`,
      `Pizzaria: ${formData.pizzaria}`,
      `Telefone: ${formData.telefone}`,
      ...(formData.email.trim() ? [`E-mail: ${formData.email.trim()}`] : []),
      `Mensagem: ${formData.mensagem}`,
    ].join('\n')
    const url = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`
    setWhatsappUrl(url)

    const whatsappWindow = window.open(url, '_blank')
    if (whatsappWindow) {
      whatsappWindow.opener = null
      setSubmitStatus('success')
      setFormData(initialFormData)
    } else {
      setSubmitStatus('error')
    }
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setSubmitStatus('idle')
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const contactInfo = [
    { icon: MessageCircle, label: 'WhatsApp', value: '(11) 99999-9999', href: 'https://wa.me/5511999999999', iconClass: 'bg-[#25D366]/10 text-[#25D366]' },
    { icon: Phone, label: 'Telefone', value: '(11) 3333-4444', href: 'tel:+551133334444', iconClass: 'bg-primary-50 text-primary-600' },
    { icon: Mail, label: 'E-mail', value: 'contato@embox.com.br', href: 'mailto:contato@embox.com.br', iconClass: 'bg-primary-50 text-primary-600' },
    { icon: MapPin, label: 'Endereço', value: 'São Paulo - SP, Brasil', href: 'https://www.google.com/maps/search/?api=1&query=S%C3%A3o%20Paulo%20SP%20Brasil', iconClass: 'bg-primary-50 text-primary-600' },
  ]

  return (
    <section id="contato" className="py-20 lg:py-32 bg-white" aria-labelledby="contact-title">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-4">
            Contato
          </span>
          <h2 id="contact-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 mb-6">
            Solicite seu
            <br />
            <span className="text-primary-600">orçamento agora</span>
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Preencha o formulário ou chame direto no WhatsApp. Resposta em até 2 horas úteis.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-1 space-y-6">
            <Card variant="elevated" padding="lg" className="sticky top-24">
              <h3 className="font-semibold text-neutral-900 mb-6">Canais de atendimento</h3>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-primary-50 transition-colors group"
                  >
                    <div className={`flex-shrink-0 p-3 rounded-lg ${item.iconClass}`}>
                      <item.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-500 uppercase tracking-wider">{item.label}</p>
                      <p className="text-base font-medium text-neutral-900 group-hover:text-primary-600 transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </Card>

            <Card variant="outlined" padding="lg" className="border-neutral-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 rounded-lg bg-primary-100 text-primary-600">
                  <CheckCircle className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 mb-2">Orçamento sem compromisso</h4>
                  <p className="text-sm text-neutral-600">
                    Receba valores, prazos e opções de personalização sem custo. Enviamos amostras físicas para aprovação.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card variant="elevated" padding="lg">
              {submitStatus === 'success' ? (
                <div className="text-center py-12" role="alert">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-6">
                    <CheckCircle className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">Solicitação pronta para enviar</h3>
                  <p className="text-neutral-600 mb-6">
                    Abrimos o WhatsApp com seus dados preenchidos. Envie a mensagem para concluir sua solicitação.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitStatus('idle')}>
                    Enviar outra mensagem
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Seu nome *"
                      placeholder="João Silva"
                      value={formData.nome}
                      onChange={(e) => handleChange('nome', e.target.value)}
                      error={errors.nome}
                      required
                      autoComplete="name"
                    />
                    <Input
                      label="Nome da pizzaria *"
                      placeholder="Pizzaria do João"
                      value={formData.pizzaria}
                      onChange={(e) => handleChange('pizzaria', e.target.value)}
                      error={errors.pizzaria}
                      required
                      autoComplete="organization"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Telefone com DDD *"
                      placeholder="(11) 99999-9999"
                      value={formData.telefone}
                      onChange={(e) => handleChange('telefone', e.target.value)}
                      error={errors.telefone}
                      required
                      type="tel"
                      autoComplete="tel"
                    />
                    <Input
                      label="E-mail"
                      placeholder="joao@pizzaria.com"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      error={errors.email}
                      autoComplete="email"
                    />
                  </div>

                  <Textarea
                    label="Mensagem *"
                    placeholder="Conte sobre sua necessidade: quantidades, tamanhos, personalização, prazo..."
                    value={formData.mensagem}
                    onChange={(e) => handleChange('mensagem', e.target.value)}
                    error={errors.mensagem}
                    required
                    rows={5}
                  />

                  {submitStatus === 'error' && (
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-red-50 border border-red-200" role="alert">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" aria-hidden="true" />
                      <p className="text-red-700 text-sm">
                        O navegador bloqueou a abertura automática.{' '}
                        <a
                          href={whatsappUrl ?? 'https://wa.me/5511999999999'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium underline"
                        >
                          Abrir WhatsApp
                        </a>
                        {' '}para continuar.
                      </p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Send className="w-5 h-5" aria-hidden="true" />
                    Enviar solicitação
                  </Button>

                  <p className="text-xs text-neutral-500 text-center">
                    Ao enviar, você concorda com nossa{' '}
                    <span>Política de Privacidade</span>.
                    Seus dados não serão compartilhados.
                  </p>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}