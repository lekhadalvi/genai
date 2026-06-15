const { api } = require("../../api");


export const generateInterviewReport = async({resume,selfDescription,Jobdescription})=>{
 
        const fromdata = new FormData();
        formdata.append("resume",resume);
        formdata.append("selfDescription",selfDescription);
        formdata.append("Jobdescription",Jobdescription);
        const response = await api.post("/interview", formdata);
        return response.data;
    
}

