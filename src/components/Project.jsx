function Project({ project, setProject }) {
    return (
        <div className="form-section">
            <h2>Project</h2>

            <label htmlFor="projectName">PROJECT NAME</label>
            <input type="text" id="projectName" placeholder="Budget Buddy" value={project.projectName} onChange={(event) => setProject({ ...project, projectName: event.target.value })} />

            <label htmlFor="projectLink">PROJECT LINK</label>
            <input type="text" id="projectLink" placeholder="budget-buddy-swart-phi.vercel.app/" value={project.projectLink} onChange={(event) => setProject({ ...project, projectLink: event.target.value })} />

            <label htmlFor="description">DESCRIPTION</label>
            <textarea id="description" placeholder="Developed a React Based Expense Tracker..." value={project.description} onChange={(event) => setProject({ ...project, description: event.target.value })}></textarea>
        </div>
    )
}

export { Project }