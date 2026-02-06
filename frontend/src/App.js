import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import "./App.css";
import Clientes from "./pages/Clientes";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/clientes" element={<Clientes />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
