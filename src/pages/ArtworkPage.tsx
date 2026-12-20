import {
  Box,
  Typography,
  Chip,
  Divider,
  Stack,
} from "@mui/material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Zoom } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/zoom";
import { useParams } from "react-router-dom";
import { useGetArtworkBySlug } from "../hooks/useArtwork";
import Loader from "../layouts/Loader";
import { mapFeaturedArtwork } from "../types/featured.data";
import { useTheme as useAppTheme } from "../ThemeContext";
import Review from "../components/review";
import { getSafeImageUrl } from "../auth/prevent";

const ArtworkDetail = () => {
  const { theme } = useAppTheme();
  const isDark = theme === "dark";

  const { slug } = useParams();
  const { data: artworkData, isLoading } = useGetArtworkBySlug(slug || "");
    if (isLoading) {
        return <Loader />;
    }
    const artwork = mapFeaturedArtwork(artworkData);
  
    const images =
    artwork.images?.length > 0
      ? artwork.images
      : [{ url: artwork.image }];

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        mx: "auto",
        px: { xs: 2, sm: 3, md: 5 },
        py: { xs: 10, md: 14 },
        backgroundColor: isDark ? "#090909" : "#faf8f5",
        color: isDark ? "#fff" : "#111",
        minHeight: "100vh",
      }}
    >
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.15fr) minmax(360px, .85fr)" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}>
        <Box sx={{ p: { xs: 1, sm: 1.5 }, borderRadius: { xs: 4, md: 6 }, overflow: "hidden", bgcolor: isDark ? "#141414" : "#fff", border: "1px solid", borderColor: isDark ? "#262626" : "#eee7df", boxShadow: isDark ? "0 24px 70px rgba(0,0,0,.35)" : "0 24px 70px rgba(55,38,21,.10)" }}>
          <Swiper
            modules={[Pagination, Zoom]}
            navigation={images.length > 1}
            pagination={{ clickable: true }}
            zoom
            loop={images.length > 1}
            slidesPerView={1}
          >
            {images.map((img: any, index: number) => (
              <SwiperSlide key={img._id || index}>
                <Box className="swiper-zoom-container" sx={{ borderRadius: 4, overflow: "hidden", bgcolor: isDark ? "#0b0b0b" : "#f3f0eb" }}>
                  <Box
                    component="img"
                    src={getSafeImageUrl(img.url) || undefined}
                    alt={`${artwork.title} ${index + 1}`}
                    sx={{ width: "100%", height: { xs: "390px", sm: "520px", md: "620px" }, objectFit: "contain", transition: "transform .5s ease", "&:hover": { transform: "scale(1.025)" } }}
                  />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>

        <Box sx={{ py: { xs: 1, md: 2 } }}>
          <Typography sx={{ color: "#f97316", fontSize: 12, fontWeight: 800, letterSpacing: 2.5, textTransform: "uppercase" }}>
            Original artwork
          </Typography>
          <Typography variant="h1" sx={{ mt: 1.5, fontSize: { xs: "2.4rem", sm: "3rem", md: "3.7rem" }, lineHeight: 1.08, fontWeight: 850, letterSpacing: "-.04em", color: isDark ? "#fff" : "#171717" }}>
            {artwork.title}
          </Typography>
          <Stack direction="row" sx={{ mt: 2.5, display: "flex", gap: 1, flexWrap: "wrap" }}>
            <Chip label={artwork.category} sx={{ fontWeight: 700, bgcolor: "rgba(249,115,22,.12)", color: isDark ? "#ffad72" : "#c2410c", borderRadius: 2 }} />
            {artwork.tags?.map((tag: string) => (
              <Chip key={tag} label={tag} variant="outlined" sx={{ borderColor: isDark ? "#393939" : "#ded6cd", color: isDark ? "#ddd" : "#555", borderRadius: 2 }} />
            ))}
          </Stack>

          <Typography sx={{ mt: 3, color: isDark ? "#c4c4c4" : "#666", whiteSpace: "pre-line", lineHeight: 1.9, fontSize: { xs: ".98rem", md: "1.05rem" } }}>
            {artwork.description || "A unique artwork, thoughtfully created with care and attention to detail."}
          </Typography>

          <Box sx={{ mt: 3.5, p: { xs: 2, sm: 2.5 }, borderRadius: 4, bgcolor: isDark ? "#121212" : "#fff", border: "1px solid", borderColor: isDark ? "#292929" : "#eee7df" }}>
            <Typography sx={{ mb: 1, fontWeight: 800, color: isDark ? "#fff" : "#222" }}>Artwork details</Typography>
            <Stack spacing={0}>
              <DetailRow label="Medium" value={artwork.medium || "Not specified"} />
              <DetailRow label="Year" value={artwork.yearCreated || "—"} />
              <DetailRow label="Availability" value={artwork.status || "Available"} />
              {artwork.isForSale && <DetailRow label="Price" value={`₹${artwork.price}`} />}
            </Stack>
            {/* <Divider sx={{ my: 1.5, borderColor: isDark ? "#292929" : "#eee7df" }} />
            <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
              <FavoriteBorderIcon sx={{ color: "#f97316" }} />
              <Typography sx={{ fontWeight: 700 }}>{artwork.likes || 0} likes</Typography>
            </Stack> */}
          </Box>
        </Box>
      </Box>

      <Divider sx={{ my: { xs: 6, md: 9 }, borderColor: isDark ? "#262626" : "#e8e1d8" }} />
      <Review />
    </Box>
  );
};

const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => {
  const { theme } = useAppTheme();
  const isDark = theme === "dark";
  return (
    <Stack
      direction="row"
      sx={{
        justifyContent:"space-between",
        py: 1,
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography sx={{ color: isDark ? "#d1d5db" : "text.secondary" }}>
        {label}
      </Typography>

      <Typography sx={{ fontWeight: 500, color: isDark ? "#fff" : "#111" }}>
        {value}
      </Typography>
    </Stack>
  );
};

export default ArtworkDetail;



// import { useParams } from "react-router-dom";
// import { Helmet } from "react-helmet-async";
// import { mapFeaturedArtwork } from "../types/featured.data";
// import { useGetArtworkBySlug } from "../hooks/useArtwork";
// import Loader from "../layouts/Loader";

// const ArtworkDetails = () => {
//   const { slug } = useParams();
//   const { data: artworkData, isLoading } = useGetArtworkBySlug(slug || "");
//   console.log("artworkData -> ", artworkData);
//   if (isLoading) {
//     return <Loader />;
//   }
//   const artwork = mapFeaturedArtwork(artworkData);
//   console.log("artwork details -> ", artwork);

//   return (
//     <>
//       <Helmet>
//         <title>{artwork.title} | Sachin Artwork</title>

//         <meta
//           name="description"
//           content={artwork.description}
//         />

//         <link
//           rel="canonical"
//           href={`https://sachinartwork.vercel.app/work/${artwork.slug}`}
//         />

//         <meta property="og:type" content="article" />
//         <meta property="og:title" content={artwork.title} />
//         <meta
//           property="og:description"
//           content={artwork.description}
//         />
//         <meta
//           property="og:image"
//           content={artwork.images[0].url}
//         />
//         <meta
//           property="og:url"
//           content={`https://sachinartwork.vercel.app/work/${artwork.slug}`}
//         />

//         <meta
//           name="twitter:card"
//           content="summary_large_image"
//         />
//         <meta
//           name="twitter:title"
//           content={artwork.title}
//         />
//         <meta
//           name="twitter:description"
//           content={artwork.description}
//         />
//         <meta
//           name="twitter:image"
//           content={artwork.images[0].url}
//         />
//       </Helmet>

//       <h1>{artwork.title}</h1>

//       <img
//         src={artwork.images[0].url}
//         alt={artwork.title}
//       />

//       <p>{artwork.description}</p>
//     </>
//   );
// };

// export default ArtworkDetails;



/*

<Helmet>

<title>{artwork.title}</title>

<meta
name="description"
content={artwork.description}
/>

<meta
property="og:image"
content={artwork.image}
/>

<link
rel="canonical"
href={`https://sachinartwork.vercel.app/work/${artwork.slug}`}
/>

</Helmet>

*/