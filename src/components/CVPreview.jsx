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


                <div className="exp-header">
                    <p className="exp-title">{experience.jobTitle}</p>
                    <p className="exp-dates">{experience.startDate} - {experience.endDate}</p>
                </div>
                <div className="exp-details">
                    <span className="exp-item">{experience.company}</span>
                    <span className="exp-item">{experience.location}</span>
                </div>
                <p className="exp-highlights">{experience.highlights}</p>
    

                <div className="edu-header">
                    <p className="edu-title">{education.degree}</p>
                    <p className="edu-dates">{education.startDate} - {education.endDate}</p>
                </div>
                <div className="edu-details">
                    <span className="edu-school">{education.school}</span>
                    <span className="edu-location">{education.location}</span>
                </div>
                <p className="edu-highlights">{education.highlights}</p>


                <div className="project-header">
                    <p className="project-title">{project.projectName}</p>
                    <p className="project-link">{project.projectLink}</p>
                </div>
                <p className="project-description">{project.description}</p>


                <p className="skills-item">{skills}</p>
            </div>
        </div>
    )
}

export { CVPreview }