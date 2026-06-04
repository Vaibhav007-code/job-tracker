function ApplicationForm({form, setForms,handleSubmit}){
    return(
        <>
        <div className="form-card">
        
          <input 
       type = "text"
       placeholder ="company name"
       value={form.company}
       onChange = {e => setForms({...form,company:e.target.value})}
       />

        <input 
       type = "text"
       placeholder ="enter the role"
       value={form.role}
       onChange = {e => setForms({...form,role:e.target.value})}
       />

        <input 
       type = "text"
       placeholder ="date"
       value={form.date_applied}
       onChange = {e => setForms({...form,date_applied:e.target.value})}
       />

        <textarea
       type = "text"
       placeholder ="write a note"
       value={form.notes}
       onChange = {e => setForms({...form,notes:e.target.value})}
       />

        <select
       
       value={form.status}
       onChange = {e => setForms({...form,status:e.target.value})}
       > 
       <option>APPLIED</option>
       <option>INTERVIEW</option>
       <option>REJECTED</option>
       <option>OFFER</option>
       </select>

       <button onClick={handleSubmit}>ADD APPLICATIONS</button>
       </div>
        </>
    )
}

export default ApplicationForm