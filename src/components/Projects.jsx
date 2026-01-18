import './Projects.css';

const projectsData = [
    {
        id: 1,
        title: 'E-commerce Platform',
        description: 'A fully featured online store with cart functionality and payment processing.',
        tags: ['React', 'Node.js', 'MongoDB'],
        link: '#'
    },
    {
        id: 2,
        title: 'Task Management App',
        description: 'Productivity tool for teams to manage tasks and projects efficiently.',
        tags: ['Vue.js', 'Firebase', 'Tailwind'],
        link: '#'
    },
    {
        id: 3,
        title: 'Financial Dashboard',
        description: 'Real-time data visualization dashboard for financial analytics.',
        tags: ['D3.js', 'React', 'TypeScript'],
        link: '#'
    },
    {
        id: 4,
        title: 'AI Image Generator',
        description: 'Web interface for generating images using stable diffusion models.',
        tags: ['Python', 'FastAPI', 'React'],
        link: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <h2 className="section-title">Selected <span className="text-gradient">Works</span></h2>
                <div className="projects-grid">
                    {projectsData.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-image-placeholder">
                                <div className="project-overlay">
                                    <a href={project.link} className="btn-view">View Project</a>
                                </div>
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="project-tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
