import { useState, useEffect, memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Calendar, MessageCircle, Instagram, Video, Globe } from 'lucide-react';
import './Tarjeta.css';

// Imágenes optimizadas con parámetros de Unsplash para menor peso
const IMAGES = [
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=75&fm=webp",
    "https://images.unsplash.com/photo-1503951914205-22f2ca7c4c64?w=800&q=75&fm=webp",
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=75&fm=webp",
    "https://images.unsplash.com/photo-1599351431202-6e0c051dd70b?w=800&q=75&fm=webp"
];

// Componente memoizado para evitar re-renders innecesarios
const SliderImage = memo(({ imgUrl, index, isActive }) => (
    <div className={`slider-image-wrapper ${isActive ? 'active' : ''}`}>
        <img
            src={imgUrl}
            alt={`Barber ${index + 1}`}
            className="bg-image"
            loading="eager"
            decoding="async"
            fetchPriority="high"
        />
    </div>
));

// Botón de acción reutilizable y memoizado
const ActionButton = memo(({ Icon, label, className, href }) => {
    const handleClick = () => {
        if (href) window.open(href, '_blank', 'noopener');
    };

    return (
        <button className={`action-button ${className}`} onClick={handleClick}>
            <Icon size={20} />
            {label}
        </button>
    );
});

const Tarjeta = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        if (!isMobile) {
            navigate('/');
        }
    }, [navigate]);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        // Precarga de todas las imágenes para que el slider sea instantáneo
        const preloadImages = async () => {
            const promises = IMAGES.map((src) => {
                return new Promise((resolve, reject) => {
                    const img = new Image();
                    img.src = src;
                    img.onload = resolve;
                    img.onerror = resolve; // Resolvemos igual para no bloquear
                });
            });

            await Promise.all(promises);
            setImagesLoaded(true);
        };

        preloadImages();

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`tarjeta-container ${imagesLoaded ? 'loaded' : ''}`}>
            <div className="content-scroll-area">
                {/* Header Slider */}
                <div className="header-slider">
                    {IMAGES.map((imgUrl, index) => (
                        <SliderImage
                            key={index}
                            imgUrl={imgUrl}
                            index={index}
                            isActive={index === currentIndex}
                        />
                    ))}
                    <div className="overlay-gradient" />

                    <div className="main-action-overlay">
                        <button className="pill-button primary pulse">
                            <Calendar size={18} />
                            Reservar
                        </button>
                    </div>
                </div>

                <div className="content-wrapper">
                    <div className="bottom-panel">
                        <div className="logo-section">
                            <Link to="/">
                                <img
                                    src="/descarga.png"
                                    alt="The Brothers Logo"
                                    className="main-logo"
                                    width="200"
                                    height="120"
                                    loading="eager"
                                    decoding="async"
                                />
                            </Link>
                        </div>

                        <h2 className="cta-text">AGENDA HOY TU CITA</h2>

                        <div className="button-stack">
                            <ActionButton Icon={Calendar} label="Reservar" className="gradient-red" />
                            <ActionButton Icon={MessageCircle} label="WhatsApp" className="gradient-green" />
                            <ActionButton Icon={Phone} label="Teléfono" className="gradient-dark" />
                        </div>

                        <h2 className="cta-text social-title">REDES SOCIALES</h2>

                        <div className="button-stack">
                            <ActionButton Icon={Instagram} label="Instagram" className="gradient-pink" />
                            <ActionButton Icon={Video} label="TikTok" className="gradient-blue" />
                            <ActionButton Icon={Globe} label="Página Web" className="gradient-purple" />
                        </div>

                        <div className="footer-space" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tarjeta;
