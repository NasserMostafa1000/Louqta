import { API_BASE_URL } from "../Utils/Constant";

/** تسجيل العميل */
export const registerClient = async (clientData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/clients/register-client`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clientData),
    });
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error in registerClient:", err);
    throw err;
  }
};

/** تسجيل البائع */
export const registerSeller = async (sellerData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/clients/register-seller`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sellerData),
    });
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error in registerSeller:", err);
    throw err;
  }
};

/** رفع صورة المستند */
export const uploadSellerDocument = async (file) => {
  try {
    const formData = new FormData();
    formData.append("imageFile", file);

    const res = await fetch(
      `${API_BASE_URL}/clients/UploadCommercialLicensePathImage`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error in uploadSellerDocument:", err);
    throw err;
  }
};
