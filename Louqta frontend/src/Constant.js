export const API_BASE_URL = "https://localhost:7231/api/";

export const StoreNameEn = "Louqta";
export const StoreNameAr = "لقطه";
import { toast } from "react-toastify";

export const showToast = (message, type = "success") => {
  if (type === "success") toast.success(message);
  else if (type === "error") toast.error(message);
  else toast.info(message);
};
