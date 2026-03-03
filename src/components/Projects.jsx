const Projects = () => {

  const projectData = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "Built using React ,JavaScript and CSS"
    },
    {
      id: 2,
      title: "E-commerce App",
      description: "Shopping website with cart system"
    },
    {
      id: 3,
      title: "student management system",
      description: "CRUD app using Java backend"
    }
  ];

  return (
    <section className="projects" id="projects">
      <h1>Projects</h1>

      <div className="cardbox">
        {projectData.map((project) => (
          <div className="cards" key={project.id}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
