import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background"></div>
            <div className="hero-content">
                <h1 className="hero-title">
                    Building Digital <span className="text-gradient">Experiences</span>
                </h1>
                <p className="hero-subtitle">
                    I am a Full Stack Developer passionate about crafting accessible, pixel-perfect, and performant web applications.
                </p>
                <div className="hero-actions">
                    <a href="#projects" className="btn btn-primary">View My Work</a>
                    <a href="#contact" className="btn btn-secondary">Contact Me</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
