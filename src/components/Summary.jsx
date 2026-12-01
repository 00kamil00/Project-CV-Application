function Summary({ summary, setSummary }) {
    return (
        <div className="form-section">
            <p className="section-nr">02</p>
            <h2 className="section-title">Summary</h2>

            <label htmlFor="summary">PROFESSIONAL SUMMARY</label>
            <textarea id="summary" placeholder="Software Engineer skilled in building React Based Components, web applications..." value={summary} onChange={(event) => setSummary(event.target.value)}></textarea>
        </div>
    )
}

export { Summary }