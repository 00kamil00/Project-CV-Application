function Education({ education, setEducation }) {
    return (
        <div className="form-section">
            <h2>Education</h2>

            <label htmlFor="degree">DEGREE OF PROGRAM</label>
            <input type="text" id="degree" placeholder="B.Tech in Computer Science" value={education.degree} onChange={(event) => setEducation({ ...education, degree: event.target.value })} />

            <label htmlFor="school">SCHOOL</label>
            <input type="text" id="school" placeholder="AGH University" value={education.school} onChange={(event) => setEducation({ ...education, school: event.target.value })} />

            <label htmlFor="edu-location">LOCATION</label>
            <input type="text" id="edu-location" placeholder="Cracow, Poland" value={education.location} onChange={(event) => setEducation({ ...education, location: event.target.value })} />

            <label htmlFor="edu-startdate">START DATE</label>
            <input type="text" id="edu-startdate" placeholder="2025" value={education.startDate} onChange={(event) => setEducation({ ...education, startDate: event.target.value })} />

            <label htmlFor="edu-enddate">END DATE</label>
            <input type="text" id="edu-enddate" placeholder="Till Now" value={education.endDate} onChange={(event) => setEducation({ ...education, endDate: event.target.value })} />

            <label htmlFor="edu-highlights">HIGHLIGHTS</label>
            <textarea id="edu-highlights" placeholder="C.G.P.A.: 9/10, Patricipated in extra curricular activities..." value={education.highlights} onChange={(event) => setEducation({ ...education, highlights: event.target.value })}></textarea>
        </div>
    )
}

export { Education }