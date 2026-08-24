import axios from "axios";

export const ArtClassRegister = async (formData: any) => {
    try {
        const res = await axios.post(`${import.meta.env.VITE_API_URL}/art/class/enrollment`, formData,{
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }); 
        return res.data;
    } catch (error) {
        console.error("Error occurred while registering for art class -> ", error);
        throw error;
    }  
}