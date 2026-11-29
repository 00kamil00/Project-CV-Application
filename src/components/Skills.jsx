function Skills({ skills, setSkills }) {
    return (
        <div className="form-section">
            <h2>Skills</h2>

            <label htmlFor="skills">SKILLS</label>
            <textarea id="skills" placeholder="HTML, CSS, JavaScript, React, Redux, Git, Github, TypeScript" value={skills} onChange={(event) => setSkills(event.target.value)}></textarea>
        </div>
    )
}

export { Skills }