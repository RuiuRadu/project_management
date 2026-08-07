import { useState } from "react";

import logo from "./assets/no-projects.png"
import YourProjects from "./components/YourProjects";
import CreateProject from "./components/CreateProject";
import ActiveProject from "./components/ActiveProject";


function App() {
  const [showCreateProject, setShowCreateProject] = useState('no-project');

  const [project, setProject] = useState({
    id: "",
    title: "",
    description: "",
    dueDate: "",
    tasks: [],
  });

const [projects, setProjects] = useState([]);

const [currentProject, setCurrentProject] = useState(null);

function handleCreateProject () {
  setShowCreateProject('create-project');
}

function handleAddProject() {
  setProjects((prevProjects) => {
    const newProject = {
      ...project,
      id: crypto.randomUUID(),
    };

    setCurrentProject(newProject);

    return [
      ...prevProjects,
      newProject,
    ];
  });

  setProject({
    id: "",
    title: "",
    description: "",
    dueDate: "",
    tasks: [],
  });

  setShowCreateProject('no-project');
}

function handleSelectProject(project) {
  setCurrentProject(project);
  setShowCreateProject('active-project');
}


  return (
    <>
    <div className="main_container">


      <div className="left_container">
        <YourProjects 
        addProject={handleCreateProject} projects={projects} 
        setShowCreateProject={setShowCreateProject} 
        handleSelectProject={handleSelectProject} />
      </div>


      <div className="right_container">
      {showCreateProject === 'no-project' && (<header>
            <img src={logo} alt="logo" />
            <h1>No Project Selected</h1>
            <h2>Select a project or get started on a new one</h2>
            <div className="create-button">
            <button onClick={handleCreateProject}>Create new project</button>
            </div>
        </header>)} 
        {showCreateProject==='create-project' && <CreateProject 
        project={project} 
        setProject={setProject} 
        onSave={handleAddProject}
        setShowCreateProject={setShowCreateProject}
        />}
        {showCreateProject==='active-project' && 
        <ActiveProject 
        currentProject={currentProject} 
        setShowCreateProject={setShowCreateProject} 
        setProjects={setProjects} 
        setCurrentProject={setCurrentProject} />}
      </div>
    </div>

    </>
  );
}

export default App;


