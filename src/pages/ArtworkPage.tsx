import {
  Box,
  Typography,
  Chip,
  Divider,
  Stack,
  Rating,
  TextField,
  Button,
  Paper,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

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
import { yellow } from "@mui/material/colors";

const ArtworkDetail = () => {
  const { theme } = useAppTheme();
  const isDark = theme === "dark";

  const { slug } = useParams();
  const { data: artworkData, isLoading } = useGetArtworkBySlug(slug || "");
    console.log("artworkData -> ", artworkData);
    if (isLoading) {
        return <Loader />;
    }
    const artwork = mapFeaturedArtwork(artworkData);
    console.log("artwork details -> ", artwork);
  
    const images =
    artwork.images?.length > 0
      ? artwork.images
      : [{ url: artwork.image }];

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1100px",
        mx: "auto",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 2, md: 5 },
        pt: { xs: 10, md: 12 },
        backgroundColor: isDark ? "#000" : "#fff",
        color: isDark ? "#fff" : "#111",
        minHeight: "100vh",
      }}
    >
      {/* IMAGE SLIDER */}
      <Box
        sx={{
          width: "100%",
          borderRadius: 3,
          overflow: "hidden",
          bgcolor: isDark ? "#111" : "#f5f5f5",
        }}
      >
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
              <Box className="swiper-zoom-container">
                <Box
                  component="img"
                  src={img.url}
                  alt={`${artwork.title} ${index + 1}`}
                  sx={{
                    width: "100%",
                    height: {
                      xs: "350px",
                      sm: "450px",
                      md: "600px",
                    },
                    objectFit: "contain",
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>

      {/* TITLE + CATEGORY */}
      <Box sx={{ mt: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            fontSize: {
              xs: "1.7rem",
              sm: "2rem",
              md: "2.4rem",
            },
            color: isDark ? "#fff" : "#111",
          }}
        >
          {artwork.title}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{ 
            flexWrap:"wrap",
            mt: 1, color: isDark ? "#fff" : "#111"
          }}
        >
          <Chip 
            label={artwork.category} 
            sx={{
                color: isDark ? "#fff" : "#111",
                borderColor: isDark ? "#fff" : "#111",
            }} 
          />
          {artwork.tags?.map((tag: string) => (
            <Chip
              key={tag}
              label={tag}
              variant="outlined"
              sx={{
                color: isDark ? "#fff" : "#111",
                borderColor: isDark ? "#fff" : "#111",
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* DESCRIPTION */}
      <Box sx={{ mt: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: isDark ? "#fff" : "#111" }}>
          About this artwork
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: isDark ? "#d1d5db" : "text.secondary",
            whiteSpace: "pre-line",
            lineHeight: 1.8,
          }}
        >
          {artwork.description}
        </Typography>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* ARTWORK DETAILS */}
      <Box>
        <Typography 
            variant="h6" 
            sx={{ fontWeight: 600, mb: 2, color: isDark ? "#fff" : "#111" }}
        
        >
          Artwork Details
        </Typography>

        <Stack spacing={1.5}>
          <DetailRow
            label="Category"
            value={artwork.category}
          />

          <DetailRow
            label="Medium"
            value={artwork.medium || "Not specified"}
          />

          <DetailRow
            label="Year"
            value={artwork.yearCreated}
          />

          <DetailRow
            label="Status"
            value={artwork.status}
          />

          {artwork.isForSale && (
            <DetailRow
              label="Price"
              value={`₹${artwork.price}`}
            />
          )}
        </Stack>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* LIKE + VIEWS */}
      <Stack
        direction="row"
        sx={{ spacing: 3, alignItems:"center", color: isDark ? "#fff" : "#111" }}
      >
        <Stack direction="row"   sx={{ spacing: 1, alignItems:"center", color: isDark ? "#fff" : "#111" }}>
          <FavoriteBorderIcon />
          <Typography sx={{ color: isDark ? "#fff" : "#111" }}>{artwork.likes || 0} Likes</Typography>
        </Stack>

        {/* <Stack direction="row" sx={{ spacing: 1, alignItems:"center" }}>
          <VisibilityOutlinedIcon />
          <Typography>{artwork.views || 0} Views</Typography>
        </Stack> */}
      </Stack>

      <Divider sx={{ my: 3 }} />

      {/* REVIEWS */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, color: isDark ? "#fff" : "#111" }}>
          Reviews
        </Typography>

        <Paper
          elevation={0}
          sx={{
            mt: 2,
            p: { xs: 2, sm: 3 },
            border: "1px solid",
            borderColor: isDark ? "#333" : "divider",
            borderRadius: 2,
            // backgroundColor: isDark ? "#111" : "#fff",
            // color: isDark ? "#fff" : "#111",
          }}
        >
          <Typography sx={{ fontWeight: 600}}>
            Write a review
          </Typography>

          <Rating sx={{ mt: 1, color:yellow }} />

          <TextField
            fullWidth
            multiline
            minRows={4}
            placeholder="Share your thoughts about this artwork..."
            sx={{ 
                mt: 2, 
                backgroundColor: "#fff",
            }}
          />

          <Button
            variant="contained"
            sx={{ mt: 2 }}
          >
            Submit Review
          </Button>
        </Paper>
      </Box>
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