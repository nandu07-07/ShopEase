import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <Hero />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/electronics" element={<ProductList category="electronics" />} />
        <Route path="/beauty" element={<ProductList category="beauty" />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;