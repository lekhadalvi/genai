import  { createContext, useState } from 'react'

export const InterviewContext = createContext()

const InterviewProvider = ({ children }) => {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [report,setReport]=useState(null)
  const [reports,setReports]=useState([])

  return (
    <InterviewContext.Provider value={{ error, setError, loading, setLoading, report, setReport, reports, setReports }}>
      {children}
    </InterviewContext.Provider>
  )
}

export default InterviewProvider