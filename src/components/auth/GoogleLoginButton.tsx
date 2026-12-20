import {
  GoogleLogin,
  type CredentialResponse,
} from "@react-oauth/google";
import { useEffect, useState } from "react";
import axios from "axios";

import { authService } from "../../apiCalls/authServiceApi";
import { useAuth } from "../../context/authContext";
import { useLocation, useNavigate } from "react-router-dom";

interface Props {
  onError: (message: string) => void;
}

type AuthPageLocationState = {
  from?: {
    pathname?: string;
  };
};

const GoogleLoginButton = ({ onError }: Props) => {
  const [buttonWidth, setButtonWidth] = useState(() =>
    Math.max(200, Math.min(350, window.innerWidth - 56))
  );
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as AuthPageLocationState | null)?.from?.pathname ?? "/";

  useEffect(() => {
    const updateButtonWidth = () => {
      setButtonWidth(Math.max(200, Math.min(350, window.innerWidth - 56)));
    };

    window.addEventListener("resize", updateButtonWidth);
    return () => window.removeEventListener("resize", updateButtonWidth);
  }, []);

  const handleSuccess = async (
    response: CredentialResponse
  ) => {
    try {
      if (!response.credential) {
        throw new Error("Google credential not received");
      }

      const result = await authService.googleLogin(
        response.credential
      );

      setUser(result.user);
      navigate(redirectTo, { replace: true });
    } catch (error: unknown) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined;
      onError(message || "Google authentication failed");
    }
  };

  return (
    <div className="w-full flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => onError("Google login failed")}
        theme="outline"
        size="large"
        shape="rectangular"
        text="continue_with"
        width={String(buttonWidth)}
      />
    </div>
  );
};

export default GoogleLoginButton;