import { useRef } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useFeatureArtwork } from "../hooks/useArtwork";
import { mapFeaturedArtworks } from "../types/featured.data";
import { useTheme as useAppTheme } from "../ThemeContext";
import { getSafeImageUrl } from "../auth/prevent";

function FeaturedWorks() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const { theme } = useAppTheme();
  const isDark = theme === "dark";
  const { data: featureData, isLoading:featureLoading } = useFeatureArtwork();
  if(featureLoading){
    return <div className="px-6 py-16 text-center text-gray-500">Loading featured artwork...</div>
  }

  const featureWork = mapFeaturedArtworks(
    featureData
  )

  return (
    <>
    {
      featureWork.length>0 
        ?(<Box
          sx={{
            py: { xs: 9, md: 14 },
            background: isDark
              ? "linear-gradient(180deg, #080808 0%, #0e0e0e 100%)"
              : "linear-gradient(180deg, #faf8f5 0%, #f4f1ec 100%)",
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
                  Selected portfolio
                </Typography>
                <Typography component="h2" sx={{ mt: 1.5, fontWeight: 800, letterSpacing: "-0.04em", fontSize: { xs: "2.25rem", sm: "3rem", md: "4rem" }, lineHeight: 1.05 }}>
                  Featured works<span style={{ color: "#f97316" }}>.</span>
                </Typography>
                <Typography sx={{ color: isDark ? "#a3a3a3" : "#6b7280", maxWidth: 600, mt: 2, lineHeight: 1.8, fontSize: { xs: "0.9rem", md: "1rem" } }}>
                  A curated collection of original sketches, paintings, and digital pieces.
                </Typography>
              </Box>
              <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 1 }}>
                {[
                  { direction: -1, label: "Scroll to previous artwork", Icon: ChevronLeft },
                  { direction: 1, label: "Scroll to next artwork", Icon: ChevronRight },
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
                <Link
                  to="/work"
                  className={`ml-2 inline-flex items-center rounded-full px-5 text-sm font-bold transition hover:bg-orange-600 ${isDark ? "bg-orange-500 text-white" : "bg-gray-900 text-white"}`}
                >
                  View all work <span className="ml-2" aria-hidden="true">↗</span>
                </Link>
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

            { 
              (featureWork.length>1 
                ? [...featureWork]
                :featureWork)
                .map((art, index) => (
                <Card
                  key={art.title || index}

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

                    overflow: "hidden",

                    color: isDark ? "#fff" : "#111827",

                    flexShrink: 0,

                    transition: "transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease",

                    cursor: "pointer",

                    "&:hover": {
                      borderColor: isDark ? "#f97316" : "#fb923c",
                      transform: "translateY(-6px)",
                      boxShadow: isDark ? "0 24px 60px #0009" : "0 24px 60px #2925241c",
                    },
                  }}
                >

                  {/* Image */}
                  <Box
                    sx={{
                      overflow: "hidden",
                    }}
                  >

                    <Box
                      component="img"
                      src={getSafeImageUrl(art.image) || undefined}
                      alt={art.title}

                      sx={{
                        width: "100%",

                        height: {
                          xs: "240px",
                          sm: "300px",
                          md: "360px",
                        },

                        objectFit: "cover",

                        transition: "0.5s",

                        "&:hover": {
                          transform: "scale(1.08)",
                        },
                      }}
                    />

                  </Box>

                  {/* Content */}
                  <CardContent
                    sx={{
                      p: {
                        xs: 2.2,
                        sm: 3,
                        md: 4,
                      },
                    }}
                  >

                    <Typography
                      sx={{
                        fontWeight: 750,
                        letterSpacing: "-0.02em",

                        fontSize: {
                          xs: "1.1rem",
                          sm: "1.4rem",
                          md: "1.8rem",
                        },
                      }}
                    >
                      {art.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#f97316",
                        fontWeight: 600,

                        mt: 1.5,

                        fontSize: {
                          xs: "0.82rem",
                          md: "1rem",
                        },
                      }}
                    >
                      {art.category}
                    </Typography>

                  </CardContent>

                </Card>
            ))}

          </Box>
          <Box sx={{ display: { xs: "flex", sm: "none" }, justifyContent: "center", px: 2.5, pt: 3 }}>
            <Link to="/work" className="rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600">
              View all work <span className="ml-2" aria-hidden="true">↗</span>
            </Link>
          </Box>
        </Box>)
      :(<></>)
    }
    </>
  );
}

export default FeaturedWorks;