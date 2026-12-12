function CVPreview({ contactInfo, summary, experience, savedExperiences, onEditExperience, education, savedEducations, onEditEducation, project, savedProjects, onEditProject, skills }) {
    return (
        <div className="preview">
            <div className="preview-header">
                <h2 className="preview-title">Live Preview</h2>
                <button className="pdf-btn" onClick={() => window.print()}>Save as PDF</button>
            </div>
            
            <div className="preview-content">

                <h1 className="user-name">{contactInfo.fullName || "Your Name"}</h1>
                <p className="user-title">{contactInfo.professionalTitle.toUpperCase()}</p>
                <div className="contact-details">
                    {contactInfo.email && <span className="contact-item">{contactInfo.email}</span>}
                    {contactInfo.phoneNumber && <span className="contact-item">{contactInfo.phoneNumber}</span>}
                    {contactInfo.location && <span className="contact-item">{contactInfo.location}</span>}
                    {contactInfo.website && <span className="contact-item web-contact-item">{contactInfo.website}</span>}
                </div>
                

                {summary && <p className="summary-item">{summary}</p>}


                {savedExperiences.map((exp, index) => (
                    <div key={index} className="saved-experience-entry">
                        <div className="exp-header">
                            <p className="exp-title">{exp.jobTitle}</p>
                            {(exp.startDate || exp.endDate) && (
                                <p className="exp-dates">
                                    {exp.startDate && <span>{exp.startDate}</span>}
                                    {(exp.startDate && exp.endDate) && " - "}
                                    {exp.endDate && <span>{exp.endDate}</span>}
                                </p>
                            )}
                        </div>
                        <div className="exp-details">
                            <span className="exp-item">{exp.company}</span>
                            <span className="exp-item">{exp.location}</span>
                        </div>
                        <div className="exp-highlights">
                            {exp.highlights && <p>{exp.highlights}</p>}
                            <button className="edit-btn" onClick={() => onEditExperience(index)}>Edit</button>
                        </div>
                    </div>
                ))}

                <div className="exp-header">
                    <p className="exp-title">{experience.jobTitle}</p>
                    {(experience.startDate || experience.endDate) && (
                        <p className="exp-dates">
                            {experience.startDate && <span>{experience.startDate}</span>}
                            {(experience.startDate && experience.endDate) && " - "}
                            {experience.endDate && <span>{experience.endDate}</span>}
                        </p>
                    )}
                </div>
                <div className="exp-details">
                    <span className="exp-item">{experience.company}</span>
                    <span className="exp-item">{experience.location}</span>
                </div>
                {experience.highlights && <p className="exp-highlights">{experience.highlights}</p>}
    


                {savedEducations.map((edu, index)=> (
                    <div key={index} className="saved-educations-entry">
                        <div className="edu-header">
                            <p className="edu-title">{edu.degree}</p>
                            {(edu.startDate || edu.endDate) && (
                                <p className="edu-dates">
                                    {edu.startDate && <span>{edu.startDate}</span>}
                                    {(edu.startDate && edu.endDate) && " - "}
                                    {edu.endDate && <span>{edu.endDate}</span>}
                                </p>
                            )}
                        </div>
                        <div className="edu-details">
                            <span className="edu-school">{edu.school}</span>
                            <span className="edu-location">{edu.location}</span>
                        </div>
                        <div className="edu-highlights">
                            {edu.highlights && <p>{edu.highlights}</p>}
                            <button className="edit-btn" onClick={() => onEditEducation(index)}>Edit</button>
                        </div>
                    </div>
                ))}

                <div className="edu-header">
                    <p className="edu-title">{education.degree}</p>
                    {(education.startDate || education.endDate) && (
                        <p className="edu-dates">
                            {education.startDate && <span>{education.startDate}</span>}
                            {(education.startDate && education.endDate) && " - "}
                            {education.endDate && <span>{education.endDate}</span>}
                        </p>
                    )}
                </div>
                <div className="edu-details">
                    <span className="edu-school">{education.school}</span>
                    <span className="edu-location">{education.location}</span>
                </div>
                {education.highlights && <p className="edu-highlights">{education.highlights}</p>}


                {savedProjects.map((proj, index) => (
                    <div key={index} className="saved-projects-entry">
                        <div className="project-header">
                            <p className="project-title">{proj.projectName}</p>
                            {proj.projectLink &&<p className="project-link">{proj.projectLink}</p>}
                        </div>
                        <div className="project-description">
                            {proj.description && <p>{proj.description}</p>}
                            <button className="edit-btn" onClick={() => onEditProject(index)}>Edit</button>
                        </div>
                    </div>
                ))}
                <div className="project-header">
                    <p className="project-title">{project.projectName}</p>
                    {project.projectLink &&<p className="project-link">{project.projectLink}</p>}
                </div>
                {project.description && <p className="project-description">{project.description}</p>}


                {skills && <p className="skills-item">{skills}</p>}
            </div>
        </div>
    )
}

export { CVPreview }