import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import BuyTradelinesPage from './pages/BuyTradelinesPage'
import SellTradelinesPage from './pages/SellTradelinesPage'
import BrokersPage from './pages/BrokersPage'
import CalculatorPage from './pages/CalculatorPage'
import GuaranteesPage from './pages/GuaranteesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import FAQPage from './pages/FAQPage'
import BlogPage from './pages/BlogPage'
import LoginPage from './pages/LoginPage'
import PricingPage from './pages/PricingPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/buy-tradelines" element={<BuyTradelinesPage />} />
        <Route path="/sell-tradelines" element={<SellTradelinesPage />} />
        <Route path="/brokers" element={<BrokersPage />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/guarantees" element={<GuaranteesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/pricing" element={<PricingPage />} />
      </Route>
    </Routes>
  )
}
