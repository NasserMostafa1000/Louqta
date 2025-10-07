import { API_BASE_URL } from "../Constant";

/** تسجيل العميل */
export const registerClient = async (clientData) => {
  try {
    const res = await fetch(`${API_BASE_URL}clients/register-client`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clientData),
    });

    let data;
    const contentType = res.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {
      data = await res.json();
    } else {
      data = await res.text();
    }

    if (!res.ok) {
      // دايمًا استخدم النص لو موجود، أو الرسالة من JSON
      const message =
        typeof data === "string"
          ? data
          : data.message || "Unknown server error";
      throw new Error(message);
    }

    return data;
  } catch (err) {
    console.error("Error in registerClient:", err);
    throw err;
  }
};

export default registerClient;
/** تسجيل البائع */
export const registerSeller = async (sellerData) => {
  try {
    const res = await fetch(`${API_BASE_URL}clients/register-seller`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sellerData),
    });

    const contentType = res.headers.get("content-type");
    let data;
    if (contentType && contentType.includes("application/json")) {
      data = await res.json();
    } else {
      data = await res.text(); // خد النص لو مش JSON
    }

    if (!res.ok) {
      // لو data نص، استخدمه مباشرة كرسالة خطأ
      throw new Error(
        typeof data === "string"
          ? data
          : data.message || `HTTP error! status: ${res.status}`
      );
    }

    return data;
  } catch (err) {
    console.error("Error in registerSeller:", err);
    throw err;
  }
};

/** رفع المستند (الرخصة أو الهوية) */
export const uploadSellerDocument = async (file, type) => {
  try {
    const formData = new FormData();
    formData.append("imageFile", file);

    let endpoint = "";
    if (type === "commercialLicense") {
      endpoint = "clients/UploadCommercialLicensePathImage";
    } else if (type === "sellerIdentity") {
      endpoint = "clients/UploadSellerIdentityPathImage";
    } else {
      throw new Error("Invalid upload type");
    }

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const data = await res.json();

    // ببساطة رجّع المسار نفسه
    return data.imageUrl;
  } catch (err) {
    console.error("Error in uploadSellerDocument:", err);
    throw err;
  }
};
