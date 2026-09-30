import axios from 'axios';

export const getReviewData = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/reviews/all`);
    // console.log("reviews data -> ",res.data.data);
    return res.data.data;
}

export const postReviewData = async (reviewData: any) => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/reviews`, reviewData, {
        headers: {
            "Content-Type": "application/json",
        },
    });
    // console.log("post review data -> ",res.data.data);
    return res.data.data;
}

export const deleteReviewData = async (reviewId: string) => {
    const res = await axios.delete(`${import.meta.env.VITE_API_URL}/reviews/${reviewId}`);
    // console.log("delete review data -> ",res.data.data);
    return res.data.data;
}