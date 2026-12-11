function Project({ project, setProject, onSave }) {
    return (
        <div className="form-section">
            <p className="section-nr">05</p>
            <h2 className="section-title">Project</h2>

            <div className="form-grid">
                <div className="input-group">
                    <label htmlFor="projectName">PROJECT NAME</label>
                    <input type="text" id="projectName" placeholder="Budget Buddy" value={project.projectName} onChange={(event) => setProject({ ...project, projectName: event.target.value })} />
                </div>

                <div className="input-group">
                    <label htmlFor="projectLink">PROJECT LINK</label>
                    <input type="text" id="projectLink" placeholder="budget-buddy-swart-phi.vercel.app/" value={project.projectLink} onChange={(event) => setProject({ ...project, projectLink: event.target.value })} />
                </div>

                <div className="input-group">
                    <label htmlFor="description">DESCRIPTION</label>
                    <textarea id="description" placeholder="Developed a React Based Expense Tracker..." value={project.description} onChange={(event) => setProject({ ...project, description: event.target.value })}></textarea>
                </div>
            </div>
            <div className="section-btns">
                <button className="save-btn" onClick={onSave}>Save</button>
            </div>
        </div>
    )
}

export { Project }