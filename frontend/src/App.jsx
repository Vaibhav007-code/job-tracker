import { useState , useEffect} from "react"
import axios from 'axios'
import ApplicationList from "./components/ApplicationList"
import ApplicationForm from "./components/applicationForm"
function App (){
  const [applications , setApplications]=useState([])
  const [form , setForms]=useState({company:'', role:'', status:'Applied', date_applied: '', notes:''})
  
const fetchApplication = async()=>{
  const response = await axios.get('https://job-tracker-hwng.onrender.com/applications')
  setApplications(response.data)
}

const handleSubmit =  async()=>{
  await axios.post('https://job-tracker-hwng.onrender.com/applications',form)
  fetchApplication();
  setForms ({company: '' , role:'' , status:'Applied' , date_applied:'', notes:''})

}

useEffect(() =>{
  fetchApplication()

} ,[])

  return(
    <>
    <div className="container">
    <div><h1>APPLICATIONS</h1></div>
    <div className="container">
  <h1>Job Tracker</h1>
  <p className="subtitle">Track every application.</p>
  
  <div className="stats">
    {['APPLIED', 'INTERVIEW', 'REJECTED', 'OFFER'].map(s => (
      <div key={s} className="stat-card">
        <div className="number">{applications.filter(a => a.status === s).length}</div>
        <div className="label">{s}</div>
      </div>
    ))}
  </div>

  <ApplicationForm form={form} setForms={setForms} handleSubmit={handleSubmit}/>
  <ApplicationList applications={applications}/>
</div>
    <ApplicationList applications={applications}/>
    <ApplicationForm form={form} setForms={setForms} handleSubmit={handleSubmit}/>

      


        
        
    
    </div>
    </>
  )
  
}
export default App