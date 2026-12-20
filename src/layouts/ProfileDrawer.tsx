
import { useState } from "react";
import { UserRound, LogOut, Moon, Sun, X } from "lucide-react";
import { useAuth } from "../context/authContext";
import { getSafeImageUrl } from "../auth/prevent";
import { useTheme } from "../ThemeContext";

interface Props {
  handleLogout: () => void;
  inline?: boolean;
}

interface ProfileAvatarProps {
  className: string;
  image?: string;
  failedImage?: string;
  onImageError: () => void;
}

function ProfileAvatar({
  className,
  image,
  failedImage,
  onImageError,
}: ProfileAvatarProps) {
  return (
    <span className={className}>
      {image && failedImage !== image ? (
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
          onError={onImageError}
        />
      ) : (
        <UserRound size={22} />
      )}
    </span>
  );
}

export default function ProfileDrawer({ handleLogout, inline = false }: Props) {
  const [open, setOpen] = useState(false);
  const [failedImage, setFailedImage] = useState<string>();
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const roleLabel = user?.role === "admin" ? "Admin" : "Customer";
  const profileImage = getSafeImageUrl(user?.profileImage);

  return (
    <div className={inline ? "w-full" : "relative"}>
      {!inline && (
        <button
          type="button"
          onClick={() => setOpen((isOpen) => !isOpen)}
          className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white text-gray-700 hover:border-orange-500 hover:text-orange-500"
          aria-label="Profile"
          aria-expanded={open}
          aria-controls="profile-details"
        >
          <ProfileAvatar
            className="flex h-full w-full items-center justify-center"
            image={profileImage}
            failedImage={failedImage}
            onImageError={() => setFailedImage(profileImage)}
          />
        </button>
      )}

      {(inline || open) && (
        <>
          {!inline && (
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
          )}

          <div
            id="profile-details"
            role={inline ? "region" : undefined}
            aria-label={inline ? "Profile details" : undefined}
            className={`${inline ? "mt-2 w-full" : "absolute right-0 top-14 z-50 w-72"} overflow-hidden rounded-2xl border shadow-xl ${
              isDark
                ? "border-gray-700 bg-neutral-900 text-white"
                : "border-gray-100 bg-white text-gray-900"
            }`}
          >
            <div className={`flex items-start gap-3 border-b p-4 ${
              isDark ? "border-gray-700" : "border-gray-100"
            }`}>
              {inline && (
                <ProfileAvatar
                  className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-100 text-orange-600"
                  image={profileImage}
                  failedImage={failedImage}
                  onImageError={() => setFailedImage(profileImage)}
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {user?.name || "Customer"}
                </p>
                <p className={`mt-0.5 break-all text-xs leading-5 ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}>
                  {user?.email || "No email available"}
                </p>
                <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  isDark
                    ? "bg-orange-500/15 text-orange-300"
                    : "bg-orange-50 text-orange-700"
                }`}>
                  {roleLabel}
                </span>
              </div>

              {!inline && (
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className={`ml-auto rounded-full p-1 ${
                    isDark
                      ? "text-gray-400 hover:bg-white/10 hover:text-white"
                      : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                  }`}
                  aria-label="Close profile popup"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className={`flex items-center gap-2 border-t p-2 ${
              isDark ? "border-gray-700" : "border-gray-100"
            }`}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  void handleLogout();
                }}
                className={`flex flex-1 items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-red-500 ${
                  isDark ? "hover:bg-red-500/10" : "hover:bg-red-50"
                }`}
              >
                <LogOut size={19} />
                Sign Out
              </button>
              {inline && (
                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    isDark
                      ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  }`}
                  aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                  title={isDark ? "Switch to light theme" : "Switch to dark theme"}
                >
                  {isDark ? <Sun size={19} /> : <Moon size={19} />}
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
