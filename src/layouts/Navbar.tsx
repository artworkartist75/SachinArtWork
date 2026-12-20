import { NavLink } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import { ArrowUpRight, Menu, Moon, Palette, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext";
import { toast } from "react-hot-toast";
import ProfileDrawer from "./ProfileDrawer";

function Navbar() {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const isDark = theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);
  const navigationItems = [
    ["/", "Home"],
    ["/work", "Gallery"],
    ["/pricing", "Pricing"],
    ["/about", "About"],
    ["/contact", "Contact"],
    ...(user ? [["/classes", "Classes"]] : []),
  ];

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("You have been signed out.");
    } catch {
      toast.error("Unable to sign out. Please try again.");
    }
  };

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full border-b px-4 py-2 shadow-md transition-colors duration-300 md:px-8 ${
        isDark
          ? "bg-black text-white border-gray-800"
          : "bg-white text-black border-gray-200"
      }`}
    >
      <div className="mx-auto flex h-12 max-w-[1400px] items-center justify-between">
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className={`flex items-center gap-3 ${isDark ? "text-white" : "text-black"}`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
            <Palette size={21} />
          </span>
          <span className="text-2xl font-extrabold tracking-tight md:text-3xl">
            Art<span className="text-orange-500">Work</span>
          </span>
        </NavLink>

        {/* Desktop navigation */}
        <div className={`hidden items-center gap-7 text-sm font-semibold md:flex md:text-base ${isDark ? "text-white" : "text-black"}`}>

        <NavLink
          to="/"
          className={({ isActive }) =>
            `hover:text-orange-500 transition ${
              isActive ? "text-orange-500" : ""
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/work"
          className={({ isActive }) =>
            `hover:text-orange-500 transition ${
              isActive ? "text-orange-500" : ""
            }`
          }
        >
          Gallery
        </NavLink>

        <NavLink
          to="/pricing"
          className={({ isActive }) =>
            `hover:text-orange-500 transition ${
              isActive ? "text-orange-500" : ""
            }`
          }
        >
          Pricing
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `hover:text-orange-500 transition ${
              isActive ? "text-orange-500" : ""
            }`
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `hover:text-orange-500 transition ${
              isActive ? "text-orange-500" : ""
            }`
          }
        >
          Contact
        </NavLink>

        {user ? (
          <>
            <NavLink
              to="/Classes"
              className={({ isActive }) =>
                `hover:text-orange-500 transition ${
                  isActive ? "text-orange-500" : ""
                }`
              }
            >
              Classes
            </NavLink>
            <ProfileDrawer handleLogout={handleLogout} />
          </>
        ) : (
          <NavLink
            to="/auth"
            className={({ isActive }) =>
              `inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-orange-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 md:text-base ${
                isActive ? "ring-2 ring-orange-300 ring-offset-2" : ""
              }`
            }
          >
            Login / Sign up
            <ArrowUpRight size={17} aria-hidden="true" />
          </NavLink>
        )}
        
        <span className="flex items-center text-sm md:text-lg font-semibold text-black dark:text-white">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={`p-2 rounded-full transition hover:scale-110 ${
              isDark ? "bg-gray-800 text-yellow-400" : "bg-gray-200 text-gray-800"
            }`}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={20} className="text-yellow-400" />
            ) : (
              <Moon size={20} className="text-gray-800" />
            )}
          </button>
        </span>
      </div>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className={`flex h-10 w-10 items-center justify-center rounded-full md:hidden ${
            isDark ? "bg-white/10 text-white" : "bg-gray-100 text-gray-900"
          }`}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <Menu size={22} />
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          />
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className={`absolute inset-y-0 right-0 flex w-96 max-w-[78vw] flex-col overflow-y-auto border-l p-6 shadow-2xl transition-transform duration-300 ${
              isDark
                ? "border-white/10 bg-[#11100fd4] text-white"
                : "border-gray-200 bg-[#fffdf9c3] text-gray-900"
            }`}
          >
            <div className="flex min-h-full flex-col">
            <div className={`flex items-center justify-between border-b pb-3 ${isDark ? "border-white/10" : "border-gray-200"}`}>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
                  <Palette size={23} />
                </span>
                <div>
                  <p className="text-2xl font-extrabold tracking-tight">
                    Art<span className="text-orange-500">Work</span>
                  </p>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                    Artist portfolio
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  isDark ? "bg-white/10 hover:bg-white/15" : "bg-gray-100 hover:bg-gray-200"
                }`}
                aria-label="Close navigation menu"
              >
                <X size={21} />
              </button>
            </div>

            <div className="pb-5 pt-6">
              <p className={`mb-2 text-xs font-bold uppercase tracking-[0.22em] ${isDark ? "text-orange-400" : "text-orange-600"}`}>
                Explore
              </p>
              {/* <h2 className="text-[1.25rem] font-black leading-tight">
                Find your next inspiration.
              </h2> */}
            </div>

            <div className="flex flex-col gap-1">
              {navigationItems.map(([path, label], index) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center gap-4 rounded-xl px-4 py-1 transition-colors ${
                      isActive
                        ? isDark
                          ? "bg-orange-500/10 text-orange-300"
                          : "bg-orange-500/10 text-orange-700"
                        : isDark
                          ? "text-gray-300 hover:bg-white/5 hover:text-white"
                          : "text-gray-700 hover:bg-black/[0.04] hover:text-black"
                    }`
                  }
                >
                  <span className={`w-6 font-mono text-xs ${isDark ? "text-gray-600 group-hover:text-orange-400" : "text-gray-400 group-hover:text-orange-600"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-base font-semibold">{label}</span>
                  <ArrowUpRight size={17} className="opacity-0 transition group-hover:opacity-100" />
                </NavLink>
              ))}
            </div>

            <div className={`mt-5 rounded-2xl border p-4 ${isDark ? "border-orange-400/20 bg-orange-500/[0.07]" : "border-orange-200 bg-orange-50"}`}>
              {/* <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${isDark ? "text-orange-300" : "text-orange-700"}`}>
                Have a project in mind?
              </p>
              <p className={`mt-1 text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Let’s make something meaningful.
              </p> */}
              <NavLink
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-orange-600"
              >
                Start a conversation <ArrowUpRight size={16} />
              </NavLink>
            </div>

            <div className={`mt-auto border-t pt-2 pb-2 ${isDark ? "border-white/10" : "border-gray-200"}`}>
              {user ? (
                <ProfileDrawer handleLogout={handleLogout} inline />
              ) : (
                <div className="flex items-center justify-between">
                  <NavLink
                    to="/auth"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-between gap-3 rounded-xl bg-orange-500 px-3 py-2 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600"
                  >
                    <span>Login</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => setTheme(isDark ? "light" : "dark")}
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      isDark ? "bg-gray-800 text-yellow-400" : "bg-gray-100 text-gray-800"
                    }`}
                    aria-label="Toggle theme"
                  >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                  </button>
                </div>
              )}
            </div>
            </div>
          </aside>
        </div>
      )}
    </nav>
  );
}

export default Navbar;