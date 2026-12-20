import { useRef } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import Rating from "@mui/material/Rating";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme as useAppTheme } from "../ThemeContext";
import { useGetReviews } from "../hooks/useReview";
import { getSafeImageUrl } from "../auth/prevent";


type ClientReview = {
  _id?: string;
  isApproved?: boolean;
  rating?: number | string;
  review?: string;
  reviewerImage?: string;
  reviewerName?: string;
};

function ClientReviews() {

  const sliderRef = useRef<HTMLDivElement>(null);
  const { theme } = useAppTheme();
  const isDark = theme === "dark";
  const { data: reviewsData, isLoading, isError } = useGetReviews();
  const reviews: ClientReview[] = (Array.isArray(reviewsData) ? reviewsData : []).filter(
    (review: ClientReview) => review.isApproved === true,
  );

  return (
    <Box
      sx={{
        py: { xs: 9, md: 13 },
        background: isDark ? "#080808" : "#faf8f5",
        color: isDark ? "#fff" : "#111827",
        overflow: "hidden",
      }}
    >

      {/* Heading */}
      <Box
        sx={{
          maxWidth: 1280,
          mx: "auto",
          mb: { xs: 5, md: 7 },
          px: { xs: 2.5, md: 6 },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 3 }}>
          <Box>
            <Typography sx={{ color: "#f97316", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.22em", textTransform: "uppercase" }}>
              Kind words
            </Typography>
            <Typography component="h2" sx={{ mt: 1.5, fontWeight: 800, letterSpacing: "-0.04em", fontSize: { xs: "2.25rem", sm: "3rem", md: "4rem" }, lineHeight: 1.05 }}>
              Client stories<span style={{ color: "#f97316" }}>.</span>
            </Typography>
            <Typography sx={{ color: isDark ? "#a3a3a3" : "#6b7280", maxWidth: 620, mt: 2, lineHeight: 1.8, fontSize: { xs: "0.9rem", md: "1rem" } }}>
              Notes from people who trusted me to make something personal.
            </Typography>
          </Box>
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 1 }}>
            {[
              { direction: -1, label: "Scroll to previous review", Icon: ChevronLeft },
              { direction: 1, label: "Scroll to next review", Icon: ChevronRight },
            ].map(({ direction, label, Icon }) => (
              <button
                key={direction}
                type="button"
                aria-label={label}
                onClick={() => sliderRef.current?.scrollBy({ left: direction * 420, behavior: "smooth" })}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition hover:border-orange-500 hover:bg-orange-500 hover:text-white ${isDark ? "border-white/15 text-white" : "border-gray-300 text-gray-800"}`}
              >
                <Icon size={20} />
              </button>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Slider */}
      <Box
        ref={sliderRef}
        sx={{
          display: "flex",
          maxWidth: 1400,
          mx: "auto",
          gap: { xs: 2, md: 3 },
          overflowX: "auto",
          scrollBehavior: "smooth",
          px: { xs: 2.5, md: 6 },
          pb: 2,
          scrollSnapType: "x mandatory",
          overscrollBehaviorX: "contain",

          "&::-webkit-scrollbar": {
            display: "none",
          },

          scrollbarWidth: "none",
        }}
      >

        {isLoading ? (
          <Typography sx={{ px: 2, color: isDark ? "#9ca3af" : "#6b7280" }}>
            Loading client reviews...
          </Typography>
        ) : isError ? (
          <Typography sx={{ px: 2, color: isDark ? "#9ca3af" : "#6b7280" }}>
            Client reviews are temporarily unavailable.
          </Typography>
        ) : reviews.length === 0 ? (
          <Typography sx={{ px: 2, color: isDark ? "#9ca3af" : "#6b7280" }}>
            No approved client reviews yet.
          </Typography>
        ) : reviews.map((review, index) => (

          <Card
            key={review._id || index}

            sx={{
              minWidth: {
                xs: "260px",
                sm: "320px",
                md: "380px",
              },

              maxWidth: {
                xs: "260px",
                sm: "320px",
                md: "380px",
              },

              scrollSnapAlign: "start",

              background: isDark ? "#111" : "#fff",

              border: isDark ? "1px solid #ffffff14" : "1px solid #e7e5e4",

              borderRadius: {
                xs: "20px",
                md: "28px",
              },

              color: isDark ? "#fff" : "#111827",

              flexShrink: 0,

              boxShadow: isDark ? "0 12px 40px #0003" : "0 12px 40px #2925240a",
              transition: "transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease",

              "&:hover": {
                borderColor: isDark ? "#f97316" : "#fb923c",
                transform: "translateY(-6px)",
                boxShadow: isDark ? "0 24px 60px #0008" : "0 24px 50px #29252418",
              },
            }}
          >

            <CardContent
              sx={{
                p: {
                  xs: 2.2,
                  sm: 3,
                  md: 4,
                },
              }}
            >

              {/* Rating */}
              <Rating
                value={Number(review.rating) || 0}
                readOnly
                sx={{
                  mb: 3,
                  color: "#f97316",
                }}
              />

              {/* Review */}
              <Typography
                sx={{
                  color: isDark ? "#d1d5db" : "#4b5563",

                  lineHeight: {
                    xs: 1.7,
                    md: 1.9,
                  },

                  fontSize: {
                    xs: "0.82rem",
                    sm: "0.9rem",
                    md: "1rem",
                  },

                  display: "-webkit-box",

                  WebkitLineClamp: {
                    xs: 4,
                    sm: 5,
                    md: 6,
                  },

                  WebkitBoxOrient: "vertical",

                  overflow: "hidden",
                  textOverflow: "ellipsis",

                  wordBreak: "break-word",

                  minHeight: {
                    xs: "90px",
                    sm: "110px",
                    md: "140px",
                  },
                }}
              >
                “{review.review}”
              </Typography>

              {/* User */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",

                  gap: 2,

                  mt: 4,
                }}
              >

                <Avatar
                  src={getSafeImageUrl(review.reviewerImage) || undefined}
                  alt={review.reviewerName || "Client"}
                  sx={{
                    width: {
                      xs: 48,
                      md: 56,
                    },

                    height: {
                      xs: 48,
                      md: 56,
                    },

                    backgroundColor: "#f97316",

                    fontWeight: "bold",

                    fontSize: {
                      xs: "1rem",
                      md: "1.2rem",
                    },
                  }}
                >
                  {review.reviewerName?.trim()?.charAt(0)?.toUpperCase() || "C"}
                </Avatar>

                <Box>

                  <Typography
                    sx={{
                      fontWeight: "bold",

                      fontSize: {
                        xs: "0.95rem",
                        md: "1.1rem",
                      },
                    }}
                  >
                    {review.reviewerName || "Client"}
                  </Typography>

                  {/* <Typography
                    sx={{
                      color: "#f97316",

                      fontSize: {
                        xs: "0.75rem",
                        md: "0.9rem",
                      },

                      mt: 0.5,
                    }}
                  >
                    {review.artType} Client
                  </Typography> */}

                </Box>

              </Box>

            </CardContent>
          </Card>

        ))}

      </Box>
    </Box>
  );
}

export default ClientReviews;