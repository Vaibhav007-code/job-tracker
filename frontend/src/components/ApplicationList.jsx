function ApplicationList({applications}){
   const statusColors = {
  'APPLIED': '#3b82f6',
  'INTERVIEW': '#f59e0b',
  'REJECTED': '#ef4444',
  'OFFER': '#22c55e'
}
    return(
        <>
        
        
        
     {applications.map(app =>(

        <div key = {app.id} className="app-card" style={{borderLeftColor: statusColors[app.status]}}>

           <p>{app.company}</p>
           <p>{app.role}</p>
           <p>{app.status}</p>
           <p>{app.notes}</p>

        </div>
     ))}
        </>
    )
}

export default ApplicationList