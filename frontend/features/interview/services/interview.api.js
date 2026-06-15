const { api } = require("../../api");


const generateInterviewReport = async({resume,selfDescription,Jobdescription})=>{
    try {
        const fromdata = new FormData();
        formdata.append("resume",resume);
        formdata.append("selfDescription",selfDescription);
        formdata.append("Jobdescription",Jobdescription);
        const response = await api.post("/interview/api", formdata);
        return response.data;
    } catch (error) {
        console.error("Error generating interview report:", error);
        throw error;
    }
}