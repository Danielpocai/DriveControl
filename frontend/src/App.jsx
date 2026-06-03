import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Corridas from "./pages/Corridas";
import NovaCorrida from "./pages/NovaCorrida";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/corridas" element={<Corridas />} />
        <Route path="/nova-corrida" element={<NovaCorrida />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;