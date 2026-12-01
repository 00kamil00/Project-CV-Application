function CVPreview({ contactInfo, summary, experience, education, project, skills }) {
    return (
        <div className="preview">
            <h2>Live Preview</h2>
            <div className="preview-content">
                <h1>{contactInfo.fullName || "John Doe"}</h1>
                <p>{contactInfo.professionalTitle}</p>
                <p>{contactInfo.email} | {contactInfo.phoneNumber} | {contactInfo.location} | {contactInfo.website}</p>
                <hr />
                <p>{summary}</p>
                <hr />
                <p>{experience.jobTitle}</p>
                <p>{experience.startDate}</p>
                <p>{experience.endDate}</p>
                <p>{experience.company} | {experience.location}</p>
                <p>{experience.highlights}</p>
                <hr />
                <p>{education.degree}</p>
                <p>{education.school} | {education.location}</p>
                <p>{education.startDate}</p>
                <p>{education.endDate}</p>
                <p>{education.highlights}</p>
                <hr />
                <p>{project.projectName}</p>
                <p>{project.projectLink}</p>
                <p>{project.description}</p>
                <hr />
                <p>{skills}</p>
            </div>
        </div>
    )
}

export { CVPreview }