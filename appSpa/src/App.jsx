import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Blog from './pages/Blog';
import Contato from './pages/Contato';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Servicos from './pages/Servicos';
import Sobre from './pages/Sobre';
import './App.css';

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/servicos" element={<Servicos />} />
                <Route path="/contato" element={<Contato />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default App;
