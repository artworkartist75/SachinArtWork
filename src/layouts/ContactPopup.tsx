import {
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaTimes,
} from "react-icons/fa";

// import socialMedia from "../data/socialMedia";
import type { ArtistInfo } from "../types/home.data";
import { useTheme as useAppTheme } from "../ThemeContext";
import { getSafeUrl } from "../auth/prevent";

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  artist: ArtistInfo
};

function ContactPopup({open, setOpen, artist}: Props) {
  const { theme } = useAppTheme();
  const isDark = theme === "dark";
  
  return (
    <>
      {/* Popup */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          
          {/* Popup Box */}
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
            onClick={(event) => event.stopPropagation()}
            className={`relative w-full max-w-lg overflow-hidden rounded-[2rem] border p-6 shadow-2xl sm:p-9 ${isDark ? "border-white/10 bg-neutral-950 text-white shadow-black/60" : "border-white bg-stone-50 text-gray-900 shadow-black/25"}`}
          >
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-orange-500/15 blur-3xl" />
            
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              type="button"
              aria-label="Close contact options"
              className={`absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-orange-500 hover:text-white ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              <FaTimes />
            </button>

            {/* Heading */}
            <div className="relative text-center">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-orange-500">
                Let’s make something meaningful
              </p>
              <h2 id="contact-popup-title" className="mb-3 text-3xl font-black tracking-tight sm:text-4xl">
              Let’s connect<span className="text-orange-500">.</span>
            </h2>

            <p className={`mx-auto mb-8 max-w-sm leading-7 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Choose a platform and tell me about the artwork you have in mind.
            </p>
            </div>

            {/* Social Media Links */}
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              
              {/* WhatsApp */}
              <a
                href={getSafeUrl(artist.whatsapplink)}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col items-center gap-3 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-green-500 hover:bg-green-500 hover:text-white ${isDark ? "border-white/5 bg-white/[0.04]" : "border-gray-200 bg-white"}`}
              >
                <FaWhatsapp className="text-4xl text-green-500 transition group-hover:text-white" />
                <span className="font-semibold">WhatsApp</span>
              </a>

              {/* Instagram */}
              <a
                href={getSafeUrl(artist.instalink)}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col items-center gap-3 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-pink-500 hover:bg-pink-500 hover:text-white ${isDark ? "border-white/5 bg-white/[0.04]" : "border-gray-200 bg-white"}`}
              >
                <FaInstagram className="text-4xl text-pink-500 transition group-hover:text-white" />
                <span className="font-semibold">Instagram</span>
              </a>

              {/* Facebook */}
              <a
                href={getSafeUrl(artist.facebooklink)}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col items-center gap-3 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-500 hover:text-white ${isDark ? "border-white/5 bg-white/[0.04]" : "border-gray-200 bg-white"}`}
              >
                <FaFacebook className="text-4xl text-blue-500 transition group-hover:text-white" />
                <span className="font-semibold">Facebook</span>
              </a>

              {/* LinkedIn */}
              <a
                href={getSafeUrl(artist.linkedinlink)}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col items-center gap-3 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-500 hover:bg-sky-500 hover:text-white ${isDark ? "border-white/5 bg-white/[0.04]" : "border-gray-200 bg-white"}`}
              >
                <FaLinkedin className="text-4xl text-sky-500 transition group-hover:text-white" />
                <span className="font-semibold">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactPopup;