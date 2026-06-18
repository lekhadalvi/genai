import { api } from "../../api";


export const generateInterviewReport = async({resume,selfDescription,jobDescription})=>{
 
        const formData = new FormData();
        formData.append("resume",resume);
        formData.append("selfDescription",selfDescription);
        formData.append("jobDescription",jobDescription);
        const response = await api.post("/interview", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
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

