export default function YourProjects({addProject, projects, handleSelectProject}) {
    return (
        <>
        <div className="your-projects-header">
            <h1>Your Projects</h1>
            <button onClick={addProject}>+ Add Project</button>
        </div>
        <ol className="projects-container">
                {projects.map((project) => (
                    <li key={project.id}>
                        <button onClick={() => handleSelectProject(project)}>
                            {project.title}
                        </button>
                    </li>
                ))}
            </ol>
        </>
    )
} 




                    