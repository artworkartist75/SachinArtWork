import { useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteReviewData,getReviewData,postReviewData } from "../apiCalls/reviewDataApi";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";


export const useGetReviews = ( ) => {
    return useQuery({
        queryKey: ["reviews"],
        queryFn: () =>  getReviewData(),
        // enabled: !!artistId,
    });
}

export const usePostReview = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (reviewData: any) => postReviewData(reviewData),
        onSuccess: () => {
            // Invalidate and refetch
            toast.success("Review submitted successfully!");
            queryClient.invalidateQueries({ queryKey: ["reviews"] });
        },
        onError: () => {
            toast.error("Something went wrong! Please try again later.");
        }
    });
}

export const useDeleteReview = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (reviewId: string) => deleteReviewData(reviewId),
        onSuccess: () => {
            // Invalidate and refetch
            toast.success("Review deleted successfully!");
            queryClient.invalidateQueries({ queryKey: ["reviews"] });
        },
        onError: () => {
            toast.error("Something went wrong! Please try again later.");
        }
    });
}
