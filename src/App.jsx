import './App.css'
import { useState } from 'react'
import { CVPreview } from './components/CVPreview'
import { Contact } from './components/Contact'
import { Summary } from './components/Summary'
import { Experience } from './components/Experience'
import { Education } from './components/Education'
import { Project } from './components/Project'
import { Skills } from './components/Skills'

function App() {
  const [contactInfo, setContactInfo] = useState({
        fullName: '',
        email: '',
        location: '',
        professionalTitle: '',
        phoneNumber: '',
        website: ''
    })

    const [summary, setSummary] = useState("")

    const [experience, setExperience] = useState({
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      highlights: ''
    })
    const [savedExperiences, setSavedExperiences] = useState([])
    const handleSaveExperience = () => {
      if (Object.values(experience).every(val => val.trim() === "")) return
      setSavedExperiences([...savedExperiences, experience])
      setExperience({
        jobTitle: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        highlights: ''
      })
    }
    const handleEditExperience = (indexToEdit) => {
      const expToEdit = savedExperiences[indexToEdit]
      setExperience(expToEdit)
      setSavedExperiences(savedExperiences.filter((_, index) => index !== indexToEdit))
    }

    const [education, setEducation] = useState({
      degree: '',
      school: '',
      location: '',
      startDate: '',
      endDate: '',
      highlights: ''
    })
    const [savedEducations, setSavedEducations] = useState([])
    const handleSaveEducation = () => {
      if (Object.values(education).every(val => val.trim() === "")) return
      setSavedEducations([...savedEducations, education])
      setEducation({
        degree: '',
        school: '',
        location: '',
        startDate: '',
        endDate: '',
        highlights: ''
      })
    }
    const handleEditEducation = (indexToEdit) => {
      const eduToEdit = savedEducations[indexToEdit]
      setEducation(eduToEdit)
      setSavedEducations(savedEducations.filter((_, index) => index !== indexToEdit))
    }
    
    const [project, setProject] = useState({
      projectName: '',
      projectLink: '',
      description: ''
    })
    const [savedProjects, setSavedProjects] = useState([])
    const handleSaveProjects= () => {
      if (Object.values(project).every(val => val.trim() === "")) return
      setSavedProjects([...savedProjects, project])
      setProject({
        projectName: '',
        projectLink: '',
        description: ''
      })
    }
    const handleEditProject = (indexToEdit) => {
      const projectToEdit = savedProjects[indexToEdit]
      setProject(projectToEdit)
      setSavedProjects(savedProjects.filter((_, index) => index !== indexToEdit))
    }

    const [skills, setSkills] = useState("")

  return (
    <>
      <header className='page-header'>
        <h1>CV Application</h1>
      </header>
      <main>
        <section className='left-column'>
          <Contact contactInfo={contactInfo} setContactInfo={setContactInfo} />
          <Summary summary={summary} setSummary={setSummary} />
          <Experience experience={experience} setExperience={setExperience} onSave={handleSaveExperience}/>
          <Education education={education} setEducation={setEducation} onSave={handleSaveEducation} />
          <Project project={project} setProject={setProject} onSave={handleSaveProjects} />
          <Skills skills={skills} setSkills={setSkills} />
        </section>
        <section className='right-column'>
          <CVPreview 
            contactInfo={contactInfo} 
            summary={summary} 
            experience={experience} savedExperiences={savedExperiences} onEditExperience={handleEditExperience}
            education={education} savedEducations={savedEducations} onEditEducation={handleEditEducation}
            project={project} savedProjects={savedProjects} onEditProject={handleEditProject} 
            skills={skills} 
          />
        </section>
      </main>
      <footer></footer>
    </>
  )
}

export { App }