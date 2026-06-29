import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Parceiros from './pages/Parceiros';
import Contacto from './pages/Contacto';
import Medicamentos from './pages/Medicamentos';
import Equipamentos from './pages/Equipamentos';
import Consumiveis from './pages/Consumiveis';
import Mobiliario from './pages/Mobiliario';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/parceiros" element={<Parceiros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/medicamentos" element={<Medicamentos />} />
        <Route path="/equipamentos" element={<Equipamentos />} />
        <Route path="/consumiveis" element={<Consumiveis />} />
        <Route path="/mobiliario_escritorio" element={<Mobiliario />} />
      </Route>
    </Routes>
  );
}
