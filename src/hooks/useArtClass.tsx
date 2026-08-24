import { useMutation } from "@tanstack/react-query";
import { ArtClassRegister } from "../apiCalls/artClassDataApi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useArtClassRegister = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ArtClassRegister,
    onSuccess: () => {
      toast.success("Registration submitted successfully! We will contact you soon.");
      navigate("/art-class/registration-success");
    },
    onError: (error: any) => {
      toast.error("Something went wrong try after sometime !");
    }
  });
};
