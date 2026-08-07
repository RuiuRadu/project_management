import { useState } from "react";

export default function ActiveProject({ currentProject, setShowCreateProject, setProjects, setCurrentProject }) {
    const [task, setTask] = useState("");

    function handleTaskChange(e) {
        setTask(e.target.value);
    }

    function handleDeleteProject(id) {
        setProjects((prevProjects) =>
            prevProjects.filter((project) => project.id !== id)
        );
        setShowCreateProject('no-project');
    }

    function handleAddTask() {
        // if (task.trim() === "") return;
    
        const updatedProject = {
            ...currentProject,
            tasks: [
                ...currentProject.tasks,
                task
            ]
        };
    
        setCurrentProject(updatedProject);
    
        setProjects((prevProjects) =>
            prevProjects.map((project) =>
                project.id === updatedProject.id
                    ? updatedProject
                    : project
            )
        );
    
        setTask("");
    }

function handleDeleteTask(index) {
    const updatedProject = {
        ...currentProject,
        tasks: currentProject.tasks.filter((_, i) => i !== index)
    };
    setCurrentProject(updatedProject);
}

    return (
        <div className="active-project-container">

            <div className="active-project-header">
                <h1><b>{currentProject.title}</b></h1>
                <button onClick={() => handleDeleteProject(currentProject.id)}>Delete</button>
            </div>

            <div className="active-project-properties">
                <h3>{currentProject.dueDate}</h3>                
                <p>{currentProject.description}</p>

            </div>

            <hr />

            <h2>Tasks</h2>
            <div className="active-project-task">
            <input
                type="text"
                value={task}
                onChange={handleTaskChange}
            />

            <button onClick={handleAddTask}>
                Add Task
            </button>
            </div>
            <ol className="active-project-tasks">
                {currentProject.tasks.map((task, index) => (
                    <li key={index}>
                        <p>{task}</p>
                        <button onClick={() => handleDeleteTask(index)}>
                            Clear
                        </button>
                    </li>
                ))}
            </ol>

        </div>
    );
}


