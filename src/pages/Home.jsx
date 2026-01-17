import { useState, useEffect, memo } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Instagram, Phone, MapPin, Clock, Calendar } from 'lucide-react';
import './Home.css';

const FeatureCard = memo(({ title, description }) => (
    <div className="feature-card">
        <div className="feature-icon-wrapper">
            <div className="feature-dot"></div>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
    </div>
));

const GALLERY_IMAGES = [
    "https://images.unsplash.com/photo-1503951914205-22f2ca7c4c64?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599351431202-6e0c051dd70b?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1521444470433-176bc55998a6?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1622286332308-206e23737b92?q=80&w=1000&auto=format&fit=crop"
];

const Home = () => {
    const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });

        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener('resize', handleResize, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    if (isMobile) {
        return <Navigate to="/tarjeta" replace />;
    }

    return (
        <div className="home-container">
            <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="logo-container">
                    <img src="/descarga.png" alt="The Brothers Logo" className="nav-logo" />
                </div>
                <div className="nav-links">
                    <a href="#inicio">Inicio</a>
                    <a href="#servicios">Servicios</a>
                    <a href="#galeria">Galería</a>
                    <a href="#contacto">Contacto</a>
                    <Link to="/tarjeta" className="btn-nav">Reservar Cita</Link>
                </div>
            </nav>

            <header className="hero-section" id="inicio">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <span className="hero-subtitle">EXPERIENCIA TRADICIONAL</span>
                    <h1 className="hero-title">THE BROTHERS<br /><span className="gold-text">BARBER SHOP</span></h1>
                    <p className="hero-description">
                        Donde la tradición se encuentra con el estilo moderno.
                        Ofrecemos la mejor experiencia de barbería premium en Madrid desde 2016.
                    </p>
                    <div className="hero-actions">
                        <Link to="/tarjeta" className="cta-button primary">
                            <Calendar size={20} />
                            Agendar Cita
                        </Link>
                        <a href="#galeria" className="cta-button secondary">Ver Galería</a>
                    </div>
                </div>
            </header>

            <section className="info-bar">
                <div className="info-item">
                    <MapPin size={24} />
                    <div>
                        <h4>Ubicación</h4>
                        <p>Madrid, España</p>
                    </div>
                </div>
                <div className="info-item">
                    <Clock size={24} />
                    <div>
                        <h4>Horario</h4>
                        <p>Lun - Sáb: 10:00 - 20:00</p>
                    </div>
                </div>
                <div className="info-item">
                    <Phone size={24} />
                    <div>
                        <h4>Teléfono</h4>
                        <p>+34 000 000 000</p>
                    </div>
                </div>
            </section>

            <section className="features-section" id="servicios">
                <div className="section-header">
                    <span className="section-tag">NUESTROS SERVICIOS</span>
                    <h2 className="section-title">ARTE EN CADA CORTE</h2>
                </div>
                <div className="features-grid">
                    <FeatureCard
                        title="Cortes de Autor"
                        description="Diseños personalizados que resaltan tu estilo único con técnica de tijera y máquina."
                    />
                    <FeatureCard
                        title="Afeitado Clásico"
                        description="Ritual tradicional con toalla caliente, espuma de alta gama y navaja barbera."
                    />
                    <FeatureCard
                        title="Cuidado de Barba"
                        description="Perfilado, hidratación y recorte para mantener una barba impecable y saludable."
                    />
                    <FeatureCard
                        title="Tratamientos"
                        description="Exfoliación facial y masajes capilares para una experiencia de relax completa."
                    />
                </div>
            </section>

            <section className="gallery-section" id="galeria">
                <div className="section-header">
                    <span className="section-tag">GALERÍA</span>
                    <h2 className="section-title">NUESTRO TRABAJO</h2>
                </div>
                <div className="gallery-grid">
                    {GALLERY_IMAGES.map((img, index) => (
                        <div key={index} className="gallery-item">
                            <img src={img} alt={`Trabajo Barbería ${index + 1}`} loading="lazy" />
                            <div className="gallery-overlay">
                                <Instagram size={24} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="main-footer" id="contacto">
                <div className="footer-content">
                    <div className="footer-brand">
                        <img src="/descarga.png" alt="Logo" className="footer-logo" />
                        <p>Pasión por la barbería clásica y el detalle.</p>
                        <div className="footer-socials">
                            <a href="#"><Instagram size={24} /></a>
                            <a href="#"><Phone size={24} /></a>
                        </div>
                    </div>
                    <div className="footer-links">
                        <h4>Enlaces</h4>
                        <a href="#inicio">Inicio</a>
                        <a href="#servicios">Servicios</a>
                        <a href="#galeria">Galería</a>
                        <Link to="/tarjeta">Reservar</Link>
                    </div>
                    <div className="footer-contact">
                        <h4>Visítanos</h4>
                        <p>Calle Falsa 123, Madrid</p>
                        <p>info@thebrothers.es</p>
                        <p>+34 600 000 000</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 The Brothers Barber Shop. Todos los derechos reservados.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
