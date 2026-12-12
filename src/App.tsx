import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from '@/components/layout/Header'
import CartDrawer from '@/components/cart/CartDrawer'
import Home from '@/pages/Home'
const Collection = lazy(() => import('@/pages/Collection'))
const Product = lazy(() => import('@/pages/Product'))
const Story = lazy(() => import('@/pages/Story'))
const Checkout = lazy(() => import('@/pages/Checkout'))
import { initSmoothScroll, scrollToTop } from '@/lib/scroll'
import { ScrollTrigger } from '@/lib/motion'

function Shell() {
  const { pathname } = useLocation()

  useEffect(() => {
    initSmoothScroll()
  }, [])

  useEffect(() => {
    if (pathname !== '/') {
      scrollToTop()
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:bg-black focus:px-3 focus:py-2 focus:text-white">Skip to content</a>
      <Header />
      <div id="main">
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/story" element={<Story />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Collection />} />
        </Routes>
        </Suspense>
      </div>
      <CartDrawer />
      <div className="grain" aria-hidden />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Shell />
    </BrowserRouter>
  )
}
