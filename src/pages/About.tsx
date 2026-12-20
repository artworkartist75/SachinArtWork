import { useState } from "react";
import { useGetArtist } from "../hooks/useArtist";
import { useGetArtwork } from "../hooks/useArtwork";
import collabrationInfo from "../layouts/collabrationInfo";
import Loader from "../layouts/Loader";
import SEO from "../services/SEO";
import { websiteJsonLdAboutPage } from "../services/JSON-LD";
import { skill } from "../data/skill";
import { useTheme as useAppTheme } from "../ThemeContext";
import { mapArtistInfo } from "../types/artist.data";
import { getSafeImageUrl } from "../auth/prevent";

function About() {
  const { data: artistData, isLoading: artistLoading } = useGetArtist();
  const { data: artWorkData, isLoading: artworkLoading } = useGetArtwork();
  const { theme } = useAppTheme();
  const isDark = theme === "dark";
  const [showFullBio, setShowFullBio] = useState(false);

  if (artistLoading || artworkLoading) {
    return <Loader />;
  }

  const artistInfo = mapArtistInfo(artistData, artWorkData);
  const jsonLdAbout = websiteJsonLdAboutPage(artistInfo);
  const bio = artistInfo.bio || "";
  const maxLength = 400;
  const isLongBio = bio.length > maxLength;

  return (
    <>
      <SEO
        title="About Artist | Sachin Artwork"
        description="Know more about artist Sachin, his artistic journey, exhibitions, collaborations and creative vision."
        keywords="Sachin artist, sachinartist, artist, Sachin Artwork, About Artist, Artist Biography"
        url="https://sachinartwork.vercel.app/about"
        jsonLd={jsonLdAbout}
      />

      <main className={`min-h-screen overflow-hidden ${isDark ? "bg-black text-white" : "bg-stone-50 text-gray-900"}`}>
        <section
          className="relative isolate w-full overflow-hidden border-b border-black/5 bg-cover bg-center bg-no-repeat dark:border-white/10"
          style={{
            backgroundImage: `${isDark
              ? "linear-gradient(110deg, rgba(0,0,0,0.96), rgba(10,10,10,0.88))"
              : "linear-gradient(110deg, rgba(250,248,245,0.97), rgba(250,248,245,0.88))"}, url(${artistInfo.backgroundImage})`,
          }}
        >
          <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-24">
            <div className="relative z-10 mx-auto w-full max-w-2xl space-y-7">
              <p className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] ${isDark ? "border-orange-400/30 bg-orange-400/10 text-orange-300" : "border-orange-500/20 bg-orange-500/10 text-orange-700"}`}>
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                {artistInfo.profession || "Independent Artist"}
              </p>

              <div className="space-y-5">
                <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                  The artist behind the{" "}
                  <span className="text-orange-500">artwork.</span>
                </h1>
                <p className={`max-w-xl text-base leading-8 sm:text-lg ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  {showFullBio || !isLongBio ? bio : `${bio.slice(0, maxLength)}...`}
                  {isLongBio && (
                    <button
                      type="button"
                      onClick={() => setShowFullBio((isExpanded) => !isExpanded)}
                      className="ml-2 whitespace-nowrap font-semibold text-orange-500 transition hover:text-orange-400"
                    >
                      {showFullBio ? "Show Less" : "Read More"}
                    </button>
                  )}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-4">
                {[
                  { value: artistInfo.stats.yearsExperience, label: "Years of experience" },
                  { value: artistInfo.stats.happyClients, label: "Happy clients" },
                  { value: artistInfo.stats.artworksCreated, label: "Artworks created" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                  >
                    <p className="text-3xl font-black tracking-tight text-orange-500 sm:text-4xl">
                      {new Intl.NumberFormat("en-IN").format(Number(stat.value) || 0)}
                      <span className="text-orange-400">+</span>
                    </p>
                    <p className={`mt-3 text-sm font-medium leading-5 sm:text-base ${isDark ? "text-gray-400" : "text-gray-600"}`}>{stat.label}</p>
                  </div>
                ))}
              </div>

              <p className={`pt-2 text-sm font-medium ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                Creating with care, detail, and a love for art.
              </p>
              
            </div>

            <div className="relative mx-auto w-full max-w-[480px] lg:mr-0">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-500/15 blur-2xl" />
              <div className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] border shadow-2xl ${isDark ? "border-white/10 bg-neutral-900 shadow-black/50" : "border-white/80 bg-white shadow-gray-900/15"}`}>
                <img
                  src={getSafeImageUrl(artistInfo.picture) || undefined}
                  alt={`${artistInfo.name || "Artist"} portrait`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/10" />
                <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:left-7 sm:top-7">
                  Original · Handcrafted · Personal
                </div>
                <div className="absolute bottom-6 left-5 right-5 rounded-2xl border border-white/20 bg-black/40 p-5 text-white backdrop-blur-lg sm:bottom-8 sm:left-7 sm:right-7 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">A little about the art</p>
                  <p className="mt-2 text-lg font-semibold leading-relaxed sm:text-xl">
                    Every piece begins with a story and is made to feel personal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center sm:mb-16">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">Made by hand, guided by imagination</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">Artistic skills</h2>
              <p className={`mx-auto mt-4 max-w-2xl leading-7 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                From expressive sketches to vibrant paintings, each medium brings a different idea to life.
              </p>
              <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skill.map((item) => (
                <article
                  key={item.id}
                  className={`group rounded-3xl border p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-orange-500/60 hover:shadow-xl hover:shadow-orange-500/5 ${isDark ? "border-white/10 bg-white/[0.03]" : "border-gray-200 bg-white"}`}
                >
                  <div className="mb-5 text-5xl transition-transform duration-300 group-hover:scale-110">{item.icon}</div>
                  <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                  <p className={`text-sm leading-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {collabrationInfo()}

        <section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
          <div className={`mx-auto max-w-7xl rounded-3xl border p-8 text-center sm:p-12 lg:p-16 ${isDark ? "border-white/10 bg-white/[0.03]" : "border-gray-200 bg-white"}`}>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">A thought to create by</p>
            <h2 className="mx-auto mt-4 max-w-4xl text-2xl font-black leading-tight tracking-tight sm:text-3xl md:text-5xl">
              “Art is not what you see, but what you make others see.”
            </h2>
            <p className="mt-6 text-lg font-semibold text-orange-500">— Edgar Degas</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default About;
