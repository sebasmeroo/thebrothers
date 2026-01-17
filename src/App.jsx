import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Lazy loading de componentes - solo se cargan cuando se necesitan
const Home = lazy(() => import('./pages/Home'));
const Tarjeta = lazy(() => import('./pages/Tarjeta'));

// Loading mínimo para transiciones rápidas
const Loading = () => (
    <div style={{
        background: '#0a0a0a',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    }}>
        <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #333',
            borderTop: '3px solid #FF5733',
            borderRadius: '50%',
            animation: 'spin 0.6s linear infinite'
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
    </div>
);

function App() {
    return (
        <Router>
            <Suspense fallback={<Loading />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/tarjeta" element={<Tarjeta />} />
                </Routes>
            </Suspense>
        </Router>
    );
}

export default App;
