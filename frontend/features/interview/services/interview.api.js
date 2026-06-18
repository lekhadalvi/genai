import { api } from "../../api";


export const generateInterviewReport = async({resume,selfDescription,jobDescription})=>{
 
        const formData = new FormData();
        formData.append("resume",resume);
        formData.append("selfDescription",selfDescription);
        formData.append("jobDescription",jobDescription);
                                // Let axios/browser set the Content-Type with boundary automatically
                                const response = await api.post("/interview", formData);
        return response.data;
    
}

export const getInterviewReportByID = async ({interviewReportId})=>{
        const response = await api.get(`/interview/${interviewReportId}`);
        return response.data;

}

export const getAllInterviewReport = async()=>{
        const response = await api.get("/interview/reports");
        return response.data;   
}

