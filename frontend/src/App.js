import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import "./App.css";
import Clientes from "./pages/Clientes";
import Home from "./pages/Home";
import Oportunidade from "./pages/Oportunidade";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/oportunidades" element={<Oportunidade />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
