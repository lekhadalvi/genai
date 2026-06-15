import { api } from "../../api";


export const generateInterviewReport = async({resume,selfDescription,Jobdescription})=>{
 
        const formData = new FormData();
        formData.append("resume",resume);
        formData.append("selfDescription",selfDescription);
        formData.append("Jobdescription",Jobdescription);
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

