import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Lookbook from './pages/Lookbook'
import Info from './pages/Info'
import Checkout from './pages/Checkout'
import OrderConfirmed from './pages/OrderConfirmed'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:slug" element={<Product />} />
        <Route path="lookbook" element={<Lookbook />} />
        <Route path="info" element={<Info />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order/:orderId" element={<OrderConfirmed />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
