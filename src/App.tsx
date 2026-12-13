import { useEffect, useState } from 'react'
import { Header, Footer } from '@/components/layout'
import { Hero, About, Products, Differentials, CTA, Contact } from '@/components/sections'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (
    localStorage.getItem('embbox-theme') === 'dark' ? 'dark' : 'light'
  ))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('embbox-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(currentTheme => currentTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" className="pt-16 lg:pt-20">
        <Hero />
        <About />
        <Products />
        <Differentials />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App