function Contact({ contactInfo, setContactInfo }) {
    return (
        <div className="form-section">
            <p className="section-nr">01</p>
            <h2 className="section-title">Contact</h2>

            <div className="form-grid">
                <div className="input-group">
                    <label htmlFor="fullname">FULL NAME</label>
                    <input type="text" id="fullname" placeholder="e.g. John Doe" value={contactInfo.fullName} onChange={(event) => setContactInfo({ ...contactInfo, fullName: event.target.value })}/>
                </div>

                <div className="input-group">
                    <label htmlFor="professionaltitle">PROFESSIONAL TITLE</label>
                    <input type="text" id="professionaltitle" placeholder="e.g. Software Engineer" value={contactInfo.professionalTitle} onChange={(event) => setContactInfo({ ...contactInfo, professionalTitle: event.target.value })}/>
                </div>
            
                <div className="input-group">
                    <label htmlFor="email">EMAIL</label>
                    <input type="email" id="email" placeholder="e.g. johndoe@gmail.com" value={contactInfo.email} onChange={(event) => setContactInfo({ ...contactInfo, email: event.target.value })}/>
                </div>

                <div className="input-group">
                    <label htmlFor="phonenumber">PHONE NUMBER</label>
                    <input type="tel" id="phonenumber" placeholder="e.g. +91 99000 31000" value={contactInfo.phoneNumber} onChange={(event) => setContactInfo({ ...contactInfo, phoneNumber: event.target.value })}/>
                </div>

                <div className="input-group">
                    <label htmlFor="contact-location">LOCATION</label>
                    <input type="text" id="contact-location" placeholder="e.g. City, Country" value={contactInfo.location} onChange={(event) => setContactInfo({ ...contactInfo, location: event.target.value })}/>
                </div>
                
                <div className="input-group">
                    <label htmlFor="website">WEBSITE</label>
                    <input type="text" id="website" placeholder="e.g. websitename.com" value={contactInfo.website} onChange={(event) => setContactInfo({ ...contactInfo, website: event.target.value })}/>
                </div>
            </div>

        </div>
    )
}

export { Contact }