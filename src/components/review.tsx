import {
    Avatar,
  Box,
    CircularProgress,
    Divider,
  Typography,
  Rating,
  TextField,
  Button,
  Paper,
} from "@mui/material";
import { useState } from "react";
import type { FormEvent } from "react";
import { useParams } from "react-router-dom";
import { useTheme as useAppTheme } from "../ThemeContext";
import { useGetArtist } from "../hooks/useArtist";
import { useGetArtworkBySlug } from "../hooks/useArtwork";
import { useGetReviews, usePostReview } from "../hooks/useReview";
import { getSafeImageUrl } from "../auth/prevent";


function Review() {
    const { theme } = useAppTheme();
    const isDark = theme === "dark";
    const { slug } = useParams();
    const { data: artistData, isLoading: isArtistLoading } = useGetArtist();
    const { data: artworkData, isLoading: isArtworkLoading } = useGetArtworkBySlug(slug || "");
    const { data: reviewsData, isLoading: areReviewsLoading } = useGetReviews();
    const postReview = usePostReview();
    const [reviewerName, setReviewerName] = useState("");
    const [rating, setRating] = useState<number | null>(null);
    const [reviewText, setReviewText] = useState("");
    const [formError, setFormError] = useState("");
    const artistId = Array.isArray(artistData) ? artistData[0]?._id : artistData?._id;
    const artworkId = artworkData?._id;
    const isSubmitting = postReview.isPending;
    const reviews = (Array.isArray(reviewsData) ? reviewsData : []).filter((item: any) => {
        const reviewedArtworkId = typeof item.artwork === "object" ? item.artwork?._id : item.artwork;
        return item.isApproved === true && String(reviewedArtworkId) === String(artworkId);
    });
    const averageRating = reviews.length
        ? reviews.reduce((total: number, item: any) => total + Number(item.rating || 0), 0) / reviews.length
        : 0;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!reviewerName.trim() || !reviewText.trim() || !rating) {
            setFormError("Enter your name, select a rating, and write a review.");
            return;
        }

        if (!artistId || !artworkId) {
            setFormError("Artist or artwork details are unavailable. Please try again.");
            return;
        }

        setFormError("");
        postReview.mutate(
            {
                artist: artistId,
                artwork: artworkId,
                reviewerName: reviewerName.trim(),
                rating,
                review: reviewText.trim(),
            },
            {
                onSuccess: () => {
                    setReviewerName("");
                    setRating(null);
                    setReviewText("");
                },
            },
        );
    };

    return (
        <Box sx={{ mt: { xs: 6, md: 9 } }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 2, mb: 3 }}>
                <Box>
                    <Typography sx={{ color: "#f97316", fontSize: 12, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>
                        Community feedback
                    </Typography>
                    <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 800, color: isDark ? "#fff" : "#171717" }}>
                        Reviews
                    </Typography>
                </Box>
                <Paper elevation={0} sx={{ display: "flex", alignItems: "center", gap: 1.25, px: 2, py: 1, borderRadius: 3, bgcolor: isDark ? "#171717" : "#fff", border: "1px solid", borderColor: isDark ? "#2b2b2b" : "#eee7df" }}>
                    <Typography sx={{ fontSize: 24, fontWeight: 800 }}>{reviews.length ? averageRating.toFixed(1) : "—"}</Typography>
                    <Box>
                        <Rating value={averageRating} precision={0.1} readOnly size="small" sx={{ color: "#f59e0b", display: "block" }} />
                        <Typography variant="caption" sx={{ color: isDark ? "#aaa" : "text.secondary" }}>
                            {reviews.length} {reviews.length === 1 ? "published review" : "published reviews"}
                        </Typography>
                    </Box>
                </Paper>
            </Box>

            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.35fr) minmax(300px, 0.8fr)" }, gap: 2.5, alignItems: "start" }}>
                <Box sx={{ display: "grid", gap: 1.5 }}>
                    {areReviewsLoading ? (
                        <Paper elevation={0} sx={{ p: 4, textAlign: "center", borderRadius: 4, bgcolor: isDark ? "#111" : "#fff" }}>
                            <CircularProgress size={26} sx={{ color: "#f97316" }} />
                        </Paper>
                    ) : reviews.length ? reviews.map((item: any) => (
                        <Paper key={item._id} elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 4, bgcolor: isDark ? "#111" : "#fff", border: "1px solid", borderColor: isDark ? "#272727" : "#eee7df" }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                <Avatar src={getSafeImageUrl(item.reviewerImage) || undefined} alt={item.reviewerName} sx={{ width: 46, height: 46, bgcolor: "#f97316", fontWeight: 700 }}>
                                    {item.reviewerName?.trim()?.charAt(0)?.toUpperCase() || "A"}
                                </Avatar>
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography sx={{ fontWeight: 750, color: isDark ? "#fff" : "#171717" }}>
                                        {item.reviewerName || "Anonymous"}
                                    </Typography>
                                    <Rating value={Number(item.rating) || 0} readOnly size="small" sx={{ color: "#f59e0b" }} />
                                </Box>
                                {item.createdAt && (
                                    <Typography variant="caption" sx={{ color: isDark ? "#999" : "text.secondary", whiteSpace: "nowrap" }}>
                                        {new Date(item.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                                    </Typography>
                                )}
                            </Box>
                            <Typography sx={{ mt: 1.5, lineHeight: 1.75, color: isDark ? "#d1d5db" : "#555" }}>
                                {item.review}
                            </Typography>
                        </Paper>
                    )) : (
                        <Paper elevation={0} sx={{ p: { xs: 3, sm: 4 }, borderRadius: 4, bgcolor: isDark ? "#111" : "#fff", border: "1px solid", borderColor: isDark ? "#272727" : "#eee7df" }}>
                            <Typography sx={{ fontWeight: 700, color: isDark ? "#fff" : "#171717" }}>Be the first to share your thoughts</Typography>
                            <Typography sx={{ mt: 0.5, color: isDark ? "#aaa" : "text.secondary" }}>Approved reviews for this artwork will appear here.</Typography>
                        </Paper>
                    )}
                </Box>

                <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3 }, borderRadius: 4, bgcolor: isDark ? "#141414" : "#fffaf5", border: "1px solid", borderColor: isDark ? "#2b2b2b" : "#f1e4d6" }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? "#fff" : "#171717" }}>Write a review</Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, color: isDark ? "#aaa" : "text.secondary" }}>Your feedback helps others discover this artwork.</Typography>
                    <Divider sx={{ my: 2, borderColor: isDark ? "#303030" : "#eee1d5" }} />
                    <Box component="form" onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            required
                            size="small"
                            label="Your name"
                            value={reviewerName}
                            onChange={(event) => setReviewerName(event.target.value)}
                        />
                        <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" sx={{ mb: 0.5, fontWeight: 600 }}>Your rating</Typography>
                            <Rating value={rating} onChange={(_, value) => setRating(value)} aria-label="Your rating" sx={{ color: "#f59e0b" }} />
                        </Box>
                        <TextField
                            fullWidth
                            required
                            multiline
                            minRows={4}
                            label="Your thoughts"
                            placeholder="What stood out to you about this artwork?"
                            value={reviewText}
                            onChange={(event) => setReviewText(event.target.value)}
                            sx={{ mt: 1.5, "& .MuiOutlinedInput-root": { bgcolor: isDark ? "#1b1b1b" : "#fff" } }}
                        />
                        {formError && <Typography role="alert" color="error" sx={{ mt: 1 }}>{formError}</Typography>}
                        {(!isArtistLoading && !isArtworkLoading && (!artistId || !artworkId)) && (
                            <Typography color="error" sx={{ mt: 1 }}>Review submission is unavailable because artist or artwork details could not be loaded.</Typography>
                        )}
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={isSubmitting || isArtistLoading || isArtworkLoading || !artistId || !artworkId}
                            sx={{ mt: 2, py: 1.2, borderRadius: 2.5, fontWeight: 750, textTransform: "none", background: "linear-gradient(100deg, #f97316, #ea580c)", boxShadow: "0 8px 20px rgba(249,115,22,.2)", "&:hover": { background: "linear-gradient(100deg, #ea580c, #c2410c)" } }}
                        >
                            {isSubmitting ? "Submitting..." : "Submit review"}
                        </Button>
                        <Typography variant="caption" sx={{ display: "block", mt: 1.25, textAlign: "center", color: isDark ? "#999" : "text.secondary" }}>
                            Reviews appear publicly after approval.
                        </Typography>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
}

export default Review;