import './About.css';

const skills = [
    { category: 'Languages', items: ['C', 'C#', 'Go', 'Java', 'AutoLISP', 'Python'] },
    { category: 'Tools', items: ['Git', 'Subversion', 'Softune', 'CANoe', 'CANalyzer', 'Teams'] },
    { category: 'Soft Skills', items: ['Problem Solving', 'Communication'] },
    { category: 'Certifications', items: ['基本情報技術者', 'MOS Excel 2016', 'MOS Excel 2019 Expert'] }
];

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            Hello! I'm a dedicated Full Stack Developer with a passion for building consistent, scalable, and user-centric web applications.
                        </p>
                        <p>
                            With a background in computer science and years of hands-on experience, I bridge the gap between engineering and design. I love solving complex technical problems and turning ideas into reality.
                        </p>
                        <p>
                            When I'm not coding, you can find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.
                        </p>
                        <a href="#contact" className="btn btn-primary btn-contact">Get in Touch</a>
                    </div>
                    <div className="skills-container">
                        {skills.map((skillGroup) => (
                            <div key={skillGroup.category} className="skill-group">
                                <h3 className="skill-category">{skillGroup.category}</h3>
                                <div className="skill-tags">
                                    {skillGroup.items.map((item) => (
                                        <span key={item} className="skill-tag">{item}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
