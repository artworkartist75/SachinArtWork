export const getSafeUrl = (url?: string) => {
  try {
    const parsedUrl = new URL(url || "");

    if (
      parsedUrl.protocol === "https:" ||
      parsedUrl.protocol === "http:"
    ) {
      return parsedUrl.href;
    }

    return undefined;
  } catch {
    return undefined;
  }
};

export const getSafeImageUrl = (url?: string) => {
  try {
    const parsedUrl = new URL(url || "");
    
    if (
      parsedUrl.protocol === "https:" &&
      (parsedUrl.hostname === "res.cloudinary.com" || parsedUrl.hostname === "lh3.googleusercontent.com")
    ) {
      return parsedUrl.href;
    }

    return "/images/artwork-placeholder.png";
  } catch {
    return "/images/artwork-placeholder.png";
  }
};

export const preventAuthAccess = (redirectUrl?: string) => {
  const safeUrl = getSafeUrl(redirectUrl);
  return safeUrl;
};