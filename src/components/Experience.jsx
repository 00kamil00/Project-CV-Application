function Experience({ experience, setExperience, onSave }) {
    return (
        <div className="form-section">
            <p className="section-nr">03</p>
            <h2 className="">Experience</h2>

            <div className="form-grid">
                <div className="input-group">
                    <label htmlFor="jobtitle">JOB TITLE</label>
                    <input type="text" id="jobtitle" placeholder="Frontend Web Developer" value={experience.jobTitle} onChange={(event) => setExperience({ ...experience, jobTitle: event.target.value })}/>
                </div>

                <div className="input-group">
                    <label htmlFor="company">COMPANY</label>
                    <input type="text" id="company" placeholder="Solution Ltd" value={experience.company} onChange={(event) => setExperience({ ...experience, company: event.target.value })}/>
                </div>

                <div className="input-group">
                    <label htmlFor="exp-startdate">START DATE</label>
                    <input type="text" id="startdate" placeholder="Jan 2026" value={experience.startDate} onChange={(event) => setExperience({ ...experience, startDate: event.target.value })}/>
                </div>

                <div className="input-group">   
                    <label htmlFor="exp-enddate">END DATE</label>
                    <input type="text" id="enddate" placeholder="Till Now" value={experience.endDate} onChange={(event) => setExperience({ ...experience, endDate: event.target.value })}/>
                </div>
            
                <div className="input-group">
                    <label htmlFor="exp-location">LOCATION</label>
                    <input type="text" id="exp-location" placeholder="Cracow, Poland" value={experience.location} onChange={(event) => setExperience({ ...experience, location: event.target.value })}/>
                </div>
                
                <div className="input-group">
                    <label htmlFor="exp-highlights">HIGHLIGHTS</label>
                    <textarea id="highlights" placeholder="Improvised a Feature for effeciency..." value={experience.highlights} onChange={(event) => setExperience({ ...experience, highlights: event.target.value })}></textarea>
                </div>
            </div>

            <div className="section-btns">
                <button className="save-btn" onClick={onSave}>Save</button>
            </div>
        </div>
    )
}

export { Experience }