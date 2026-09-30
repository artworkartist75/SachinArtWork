import axios from 'axios';

export const getArtworkData = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/artworks`);
    // console.log("artworks data -> ",res.data.data);
    return res.data.data;
}

export const getFeaturedArtwork = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/featuredArtwork`);
    // console.log("getFeaturedArtWork data -> ",res.data.data);
    return res.data.data;
}

export const getArtworkBySlug = async (slug: string) => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/artworkslug/${slug}`);
    // console.log("getArtworkBySlug data -> ",res.data.data);
    return res.data.data;
}