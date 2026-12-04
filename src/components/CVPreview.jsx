function CVPreview({ contactInfo, summary, experience, education, project, skills }) {
    return (
        <div className="preview">
            <h2 className="preview-title">Live Preview</h2>
            <div className="preview-content">
                <h1 className="user-name">{contactInfo.fullName || "Your Name"}</h1>
                <p className="user-title">{contactInfo.professionalTitle.toUpperCase()}</p>
                
                <div className="contact-details">
                    <span className="contact-item">{contactInfo.email}</span>
                    <span className="contact-item">{contactInfo.phoneNumber}</span>
                    <span className="contact-item">{contactInfo.location}</span>
                    <span className="contact-item web-contact-item">{contactInfo.website}</span>
                </div>
                
                <p className="summary-item">{summary}</p>
                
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