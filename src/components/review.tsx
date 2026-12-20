import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Divider,
  Paper,
  Rating,
  TextField,
  Typography,
} from "@mui/material";
import { MessageSquareQuote, Star } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { useParams } from "react-router-dom";
import { useTheme as useAppTheme } from "../ThemeContext";
import { useGetArtist } from "../hooks/useArtist";
import { useGetArtworkBySlug } from "../hooks/useArtwork";
import { useGetReviews, usePostReview } from "../hooks/useReview";
import { getSafeImageUrl } from "../auth/prevent";

type ArtworkReference = string | { _id?: string } | null | undefined;

interface ReviewItem {
  _id: string;
  artwork?: ArtworkReference;
  isApproved?: boolean;
  reviewerName?: string;
  reviewerImage?: string;
  rating?: number;
  review?: string;
  createdAt?: string;
}

function Review() {
  const { theme } = useAppTheme();
  const isDark = theme === "dark";
  const { slug } = useParams();
  const { data: artistData, isLoading: isArtistLoading } = useGetArtist();
  const {
    data: artworkData,
    isLoading: isArtworkLoading,
  } = useGetArtworkBySlug(slug || "");
  const {
    data: reviewsData,
    isLoading: areReviewsLoading,
    isError: reviewsFailed,
  } = useGetReviews();
  const postReview = usePostReview();
  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState<number | null>(null);
  const [reviewText, setReviewText] = useState("");
  const [formError, setFormError] = useState("");

  const artistId = Array.isArray(artistData)
    ? artistData[0]?._id
    : artistData?._id;
  const artworkId = artworkData?._id;
  const isSubmitting = postReview.isPending;
  const reviews: ReviewItem[] = (
    Array.isArray(reviewsData) ? reviewsData : []
  ).filter((item: ReviewItem) => {
    if (!artworkId || item.isApproved !== true) return false;
    const reviewedArtworkId =
      typeof item.artwork === "object" ? item.artwork?._id : item.artwork;
    return String(reviewedArtworkId) === String(artworkId);
  });
  const averageRating = reviews.length
    ? reviews.reduce(
        (total, item) => total + Number(item.rating || 0),
        0,
      ) / reviews.length
    : 0;
  const cardBackground = isDark ? "#111111" : "#ffffff";
  const borderColor = isDark ? "#292929" : "#eee7df";
  const mutedText = isDark ? "#a3a3a3" : "#71717a";
  const fieldSx = {
    "& .MuiInputLabel-root": {
      color: isDark ? "#a3a3a3" : "#71717a",
    },
    "& .MuiInputLabel-root.Mui-focused": { color: "#f97316" },
    "& .MuiOutlinedInput-root": {
      color: isDark ? "#f5f5f5" : "#171717",
      bgcolor: isDark ? "#1b1b1b" : "#ffffff",
      "& fieldset": { borderColor: isDark ? "#404040" : "#d4d4d8" },
      "&:hover fieldset": { borderColor: isDark ? "#666" : "#a1a1aa" },
      "&.Mui-focused fieldset": { borderColor: "#f97316" },
    },
  };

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
    <Box component="section" aria-labelledby="reviews-heading" sx={{ mt: { xs: 6, md: 9 } }}>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          flexWrap: "wrap",
          alignItems: { xs: "flex-start", sm: "end" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#f97316",
              fontSize: "0.72rem",
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Community feedback
          </Typography>
          <Typography
            id="reviews-heading"
            component="h2"
            sx={{
              mt: 0.75,
              fontSize: { xs: "1.8rem", sm: "2.2rem" },
              fontWeight: 850,
              letterSpacing: "-0.04em",
              color: isDark ? "#fff" : "#171717",
            }}
          >
            Reviews
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            px: 2,
            py: 1.25,
            borderRadius: 3,
            bgcolor: cardBackground,
            border: "1px solid",
            borderColor,
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              bgcolor: "rgba(245,158,11,.12)",
              color: "#f59e0b",
            }}
          >
            <Star size={20} fill="currentColor" />
          </Box>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                sx={{
                  fontSize: "1.35rem",
                  fontWeight: 850,
                  lineHeight: 1,
                  color: isDark ? "#fff" : "#171717",
                }}
              >
                {reviews.length ? averageRating.toFixed(1) : "—"}
              </Typography>
              <Rating
                value={averageRating}
                precision={0.1}
                readOnly
                size="small"
                sx={{ color: "#f59e0b" }}
              />
            </Box>
            <Typography variant="caption" sx={{ color: mutedText }}>
              {reviews.length}{" "}
              {reviews.length === 1 ? "published review" : "published reviews"}
            </Typography>
          </Box>
        </Paper>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1.35fr) minmax(300px, .8fr)",
          },
          gap: { xs: 2, md: 3 },
          alignItems: "start",
        }}
      >
        <Box
          component="div"
          aria-live="polite"
          sx={{ display: "grid", gap: 1.5, minWidth: 0 }}
        >
          {areReviewsLoading ? (
            <Paper
              elevation={0}
              sx={{
                minHeight: 150,
                display: "grid",
                placeItems: "center",
                borderRadius: 3,
                bgcolor: cardBackground,
                border: "1px solid",
                borderColor,
              }}
            >
              <CircularProgress size={28} sx={{ color: "#f97316" }} />
            </Paper>
          ) : reviewsFailed ? (
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3,
                bgcolor: cardBackground,
                border: "1px solid",
                borderColor,
              }}
            >
              <Typography sx={{ fontWeight: 750, color: isDark ? "#fff" : "#171717" }}>
                Reviews are temporarily unavailable.
              </Typography>
              <Typography sx={{ mt: 0.5, color: mutedText }}>
                Please try again later.
              </Typography>
            </Paper>
          ) : reviews.length ? (
            reviews.map((item) => {
              const reviewDate = item.createdAt
                ? new Date(item.createdAt)
                : null;

              return (
                <Paper
                  key={item._id}
                  component="article"
                  elevation={0}
                  sx={{
                    p: { xs: 2, sm: 2.75 },
                    borderRadius: 3.5,
                    bgcolor: cardBackground,
                    border: "1px solid",
                    borderColor,
                    boxShadow: isDark
                      ? "0 8px 24px rgba(0,0,0,.12)"
                      : "0 8px 24px rgba(55,38,21,.035)",
                    transition:
                      "border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease",
                    "&:hover": {
                      borderColor: isDark ? "#444" : "#e5d4c3",
                      boxShadow: isDark
                        ? "0 14px 32px rgba(0,0,0,.2)"
                        : "0 14px 32px rgba(55,38,21,.08)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: { xs: 1.25, sm: 1.75 },
                      minWidth: 0,
                    }}
                  >
                    <Avatar
                      src={getSafeImageUrl(item.reviewerImage) || undefined}
                      alt={item.reviewerName || "Reviewer"}
                      sx={{
                        width: { xs: 42, sm: 48 },
                        height: { xs: 42, sm: 48 },
                        flexShrink: 0,
                        bgcolor: "#f97316",
                        fontWeight: 700,
                        boxShadow: "0 4px 12px rgba(249,115,22,.2)",
                      }}
                    >
                      {item.reviewerName?.trim()?.charAt(0)?.toUpperCase() || "A"}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          fontWeight: 750,
                          lineHeight: 1.35,
                          color: isDark ? "#fff" : "#171717",
                        }}
                      >
                        {item.reviewerName || "Anonymous"}
                      </Typography>
                      <Rating
                        value={Number(item.rating) || 0}
                        readOnly
                        size="small"
                        sx={{
                          mt: 0.35,
                          color: "#f59e0b",
                          display: "flex",
                          flexDirection: "row",
                          flexWrap: "nowrap",
                          width: "fit-content",
                          lineHeight: 1,
                          "& .MuiRating-icon": { display: "flex" },
                        }}
                      />
                    </Box>
                    {reviewDate && !Number.isNaN(reviewDate.getTime()) && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: mutedText,
                          whiteSpace: "nowrap",
                          flexShrink: 0,
                          pt: 0.25,
                        }}
                      >
                        {reviewDate.toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </Typography>
                    )}
                  </Box>
                  <Typography
                    sx={{
                      mt: 2,
                      pt: 1.75,
                      borderTop: "1px solid",
                      borderColor,
                      color: isDark ? "#d1d5db" : "#52525b",
                      lineHeight: 1.75,
                      whiteSpace: "pre-line",
                      overflowWrap: "anywhere",
                      fontSize: { xs: "0.95rem", sm: "1rem" },
                    }}
                  >
                    {item.review}
                  </Typography>
                </Paper>
              );
            })
          ) : (
            <Paper
              elevation={0}
              sx={{
                minHeight: 180,
                p: { xs: 3, sm: 4 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                borderRadius: 3,
                bgcolor: cardBackground,
                border: "1px solid",
                borderColor,
              }}
            >
              <MessageSquareQuote size={24} color="#f97316" />
              <Typography
                sx={{
                  mt: 1.5,
                  fontWeight: 800,
                  color: isDark ? "#fff" : "#171717",
                }}
              >
                Be the first to share your thoughts
              </Typography>
              <Typography sx={{ mt: 0.5, color: mutedText, lineHeight: 1.6 }}>
                Approved reviews for this artwork will appear here.
              </Typography>
            </Paper>
          )}
        </Box>

        <Paper
          component="aside"
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderRadius: 3.5,
            bgcolor: isDark ? "#141414" : "#fffaf5",
            border: "1px solid",
            borderColor: isDark ? "#2b2b2b" : "#f1e4d6",
          }}
        >
          <Typography
            component="h3"
            sx={{
              fontSize: "1.2rem",
              fontWeight: 850,
              color: isDark ? "#fff" : "#171717",
            }}
          >
            Write a review
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5, color: mutedText }}>
            Your feedback helps others discover this artwork.
          </Typography>
          <Divider
            sx={{
              my: 2,
              borderColor: isDark ? "#303030" : "#eee1d5",
            }}
          />

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              required
              size="small"
              label="Your name"
              autoComplete="name"
              value={reviewerName}
              onChange={(event) => {
                setReviewerName(event.target.value);
                setFormError("");
              }}
              sx={fieldSx}
            />
            <Box sx={{ mt: 2 }}>
              <Typography
                component="label"
                sx={{
                  display: "block",
                  mb: 0.5,
                  fontSize: "0.875rem",
                  fontWeight: 650,
                  color: isDark ? "#d4d4d4" : "#3f3f46",
                }}
              >
                Your rating
              </Typography>
              <Rating
                value={rating}
                onChange={(_, value) => {
                  setRating(value);
                  setFormError("");
                }}
                aria-label="Your rating"
                sx={{ color: "#f59e0b" }}
              />
            </Box>
            <TextField
              fullWidth
              required
              multiline
              minRows={4}
              label="Your thoughts"
              placeholder="What stood out to you about this artwork?"
              value={reviewText}
              onChange={(event) => {
                setReviewText(event.target.value);
                setFormError("");
              }}
              sx={{ ...fieldSx, mt: 1.5 }}
            />
            {formError && (
              <Typography role="alert" color="error" sx={{ mt: 1 }}>
                {formError}
              </Typography>
            )}
            {!isArtistLoading &&
              !isArtworkLoading &&
              (!artistId || !artworkId) && (
                <Typography color="error" sx={{ mt: 1, fontSize: "0.85rem" }}>
                  Review submission is unavailable because artist or artwork
                  details could not be loaded.
                </Typography>
              )}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={
                isSubmitting ||
                isArtistLoading ||
                isArtworkLoading ||
                !artistId ||
                !artworkId
              }
              sx={{
                mt: 2,
                minHeight: 46,
                borderRadius: 2.5,
                fontWeight: 750,
                textTransform: "none",
                background: "linear-gradient(100deg, #f97316, #ea580c)",
                boxShadow: "0 8px 20px rgba(249,115,22,.2)",
                "&:hover": {
                  background: "linear-gradient(100deg, #ea580c, #c2410c)",
                },
              }}
            >
              {isSubmitting ? "Submitting…" : "Submit review"}
            </Button>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 1.25,
                textAlign: "center",
                color: mutedText,
              }}
            >
              Reviews appear publicly after approval.
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

export default Review;
