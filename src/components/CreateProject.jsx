// import { useState } from "react";



export default function CreateProject({project, setProject, onSave}) {
//   const [project, setProject] = useState({
//     title: "",
//     description: "",
//     dueDate: "",
//   });

  function onChangeTitle(e) {
    setProject({ ...project, title: e.target.value });
  }

  function onChangeDescription(e) {
    setProject({ ...project, description: e.target.value });
  }

  function onChangeDueDate(e) {
    setProject({ ...project, dueDate: e.target.value });
  }


function onCancel() {
  setProject({
    title: "",
    description: "",
    dueDate: "",
  });
}

  return (
    <div className="create-project-container">
      <div className="top-buttons">
        <button className="cancel-button" onClick={onCancel}>Cancel</button>
        <button className="save-button" 
        onClick={() => {
            onSave();
          }}
          >Save</button>
      </div>

      <div className="input-fields">
        <p>Title</p>
        <input
          type="text"
          value={project.title}
          onChange={onChangeTitle}
        />

        <p>Description</p>
        <textarea
          value={project.description}
          onChange={onChangeDescription}
        />

        <p>Due Date</p>
        <input
          type="date"
          value={project.dueDate}
          onChange={onChangeDueDate}
        />
      </div>
    </div>
  );
}