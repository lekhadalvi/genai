import { useContext } from "react";
import { InterviewContext } from "../context/InterviewContext";
import { generateInterviewReport } from "../services/interview.api";



export const useInterview = () => {
    const context = useContext(InterviewContext);
    const { error, setError, loading, setLoading, report, setReport, reports, setReports } = context;

    const generateReport = async({resume,selfDescription,jobDescription}) => {
        setLoading(true);
        setError(null);
        try {
        const response = await generateInterviewReport({resume,selfDescription,jobDescription});
        setReport(response);
        return response;
            
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };


    return {
        error,
        setError,
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports,
        generateReport
    }
}