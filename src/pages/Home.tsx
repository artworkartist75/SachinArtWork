import { useState } from 'react';
import '../index.css';
import FeaturedWorks from '../layouts/Featured';
import ContactPopup from '../layouts/ContactPopup';
import ClientReviews from '../layouts/reviewClient';
import ArtServices from '../layouts/Services';
// import socialMedia from '../data/socialMedia';
// import { mapArtistInfo } from '../types/artist.data';
import { useGetArtist } from '../hooks/useArtist';
import { useGetArtwork } from '../hooks/useArtwork';
import { mapInfo } from '../types/home.data';
import { useNavigate } from 'react-router-dom';
import { useYoutubeStats } from '../hooks/useStats';
import { websiteJsonLdHomePage } from '../services/JSON-LD';
import SEO from '../services/SEO';
import Loader from '../layouts/Loader';
import { useTheme as useAppTheme } from '../ThemeContext';
import { getSafeImageUrl } from "../auth/prevent";

function Home() {

    const navigate = useNavigate();
    const [openPopup, setOpenPopup] = useState(false);
    const [showFullBio, setShowFullBio] = useState(false);
    const { theme } = useAppTheme();
    const isDark = theme === 'dark';
    const { data: artistData, isLoading:artistLoading } = useGetArtist();
    const { data: artWorkData, isLoading:artworkLoading } = useGetArtwork();
    const { data: stats, isLoading:statsLoading } = useYoutubeStats();

    if (
        artistLoading || artworkLoading || statsLoading
        //|| collabLoading
    ) {
        return <Loader/>;
    }

    const artistInfo = mapInfo(
        artistData,
        artWorkData,
        stats,
        // reviewData
    );

    const artType = [
        "Custom Artwork",
        "Portrait Sketch",
        "Canvas Painting",
        "Digital art",
    ];

    const bio = artistInfo.bio || "";
    const maxLength = 300;
    const isLongBio = bio.length > maxLength;

return (
    <>
        <SEO
            title="Sachin Artwork | Original Paintings & Sketches"
            description="Explore original paintings, portraits, pencil sketches, and digital artwork by Sachin."
            keywords="Sachin artist, sachinartist, artist,Sachin Artwork, Paintings, Pencil Sketch, Portrait, Digital Art"
            url="https://sachinartwork.vercel.app/"
            jsonLd={websiteJsonLdHomePage}         
        />
        <div className={`min-h-screen overflow-hidden ${isDark ? 'bg-black text-white' : 'bg-stone-50 text-gray-900'}`}>

            {/* Hero Section */}
            <section className="relative isolate w-full overflow-hidden border-b border-black/5 bg-cover bg-center bg-no-repeat dark:border-white/10"
                style={{
                    backgroundImage: `
                    ${isDark ? 'linear-gradient(110deg, rgba(0,0,0,0.98), rgba(9,9,9,0.94))' : 'linear-gradient(110deg, rgba(250,248,245,0.97), rgba(250,248,245,0.88))'},
                    url(${artistInfo.backgroundImage})
                    `,
                }}
            >
                <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
                <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-4 pb-12 pt-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-24">
                    <div className="relative z-10 mx-auto w-full max-w-2xl space-y-6 sm:space-y-7">
                        <p className="text-xs font-bold uppercase tracking-[0.28em] text-orange-500 sm:text-sm">
                            {artistInfo.profession || "Freelance Artist"}
                        </p>

                        <div className="space-y-5">
                            <h1 className="max-w-3xl text-[2.65rem] font-black uppercase leading-[1.08] tracking-tight sm:text-5xl lg:text-[4.25rem]">
                                Sketches,<br />
                                Paintings &amp;<br />
                                Digital Artwork
                            </h1>
                            <p className={`max-w-xl text-sm leading-7 sm:text-base sm:leading-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                {showFullBio || !isLongBio
                                    ? bio
                                    : `${bio.slice(0, maxLength)}...`}
                                {isLongBio && (
                                    <button
                                        onClick={() => setShowFullBio(!showFullBio)}
                                        className="ml-2 whitespace-nowrap font-semibold text-orange-500 transition hover:text-orange-400"
                                    >
                                        {showFullBio ? "Show Less" : "Read More"}
                                    </button>
                                )}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                className="rounded-md bg-orange-500 px-5 py-3 font-bold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
                                onClick={() => navigate("/work")}
                            >
                                Explore Art <span aria-hidden="true">↗</span>
                            </button>
                            <button
                                onClick={() => setOpenPopup(true)}
                                className={`rounded-md border px-5 py-3 font-bold transition duration-300 hover:-translate-y-0.5 ${isDark ? 'border-white/20 bg-white/5 hover:border-white/50 hover:bg-white/10' : 'border-gray-300 bg-white/70 hover:border-gray-500 hover:bg-white'}`}
                            >
                                Contact Me
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                            {artType.map((art) => (
                                <span
                                    key={art}
                                    className={`rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${isDark ? 'border-white/10 bg-white/[0.04] text-gray-300 hover:border-orange-400/50' : 'border-black/10 bg-white/60 text-gray-700 hover:border-orange-400'}`}
                                >
                                    {art}
                                </span>
                            ))}
                        </div>

                    </div>

                    <div className="relative hidden w-full max-w-[480px] lg:mr-0 lg:block">
                        <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-500/15 blur-2xl" />
                        <div className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] border shadow-2xl ${isDark ? 'border-white/10 bg-neutral-900 shadow-black/50' : 'border-white/80 bg-white shadow-gray-900/15'}`}>
                            <img
                                src={getSafeImageUrl(artistInfo.picture) || undefined}
                                alt={`${artistInfo.name || "Artist"} creating artwork`}
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/10" />
                            <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:left-7 sm:top-7">
                                Original · Handcrafted · Personal
                            </div>
                            <div className="absolute bottom-6 left-5 right-5 rounded-2xl border border-white/20 bg-black/40 p-5 text-white backdrop-blur-lg sm:bottom-8 sm:left-7 sm:right-7 sm:p-6">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">A little about the art</p>
                                <p className="mt-2 text-lg font-semibold leading-relaxed sm:text-xl">
                                    “Art speaks where words are unable to explain.”
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Works Section */}
            {
                // artistInfo.featuredArtwork.length > 0 ? 
                // (
                <FeaturedWorks/>
            // ):(<></>)
            }

            {/* Client Reviews Section */}
            <ClientReviews/>

            {/* Services Section */}
            <ArtServices/>

            {/* Achievements Section */}
            <section className={`px-5 py-20 sm:px-8 lg:px-12 lg:py-28 ${isDark ? 'bg-neutral-950' : 'bg-stone-100/80'}`}>
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center sm:mb-16">
                        <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">
                            Achievements
                        </p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
                            Artistic milestones
                        </h2>
                        <p className={`mx-auto mt-4 max-w-2xl leading-7 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            A few numbers that tell the story of the creative journey so far.
                        </p>
                        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500"></div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
                        {artistInfo.artMilestones.map((milestone, index) => (
                            <div
                                key={`${milestone.title}-${index}`}
                                className={`group rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/5 sm:rounded-3xl sm:p-7 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-gray-200 bg-white'}`}
                            >
                                <p className="text-3xl font-black tracking-tight text-orange-500 sm:text-4xl">
                                    {new Intl.NumberFormat("en-IN").format(Number(milestone.achievement) || 0)}
                                    <span className="text-orange-400">+</span>
                                </p>
                                <p className={`mt-3 text-sm font-medium leading-5 sm:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                    {milestone.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <ContactPopup
                open={openPopup}
                setOpen={setOpenPopup}
                artist={artistInfo}
            />
        </div>
    </>
  );
}

export default Home;