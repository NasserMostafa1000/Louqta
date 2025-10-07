import { useLanguage } from "../../Context/LangContext";
import { useTheme } from "../../Context/ThemeContext";
import { useState } from "react";
import {
  registerSeller,
  uploadSellerDocument,
} from "../../Services/ClientsAndSellerSignin.js";

// استيراد الأيقونات
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaStore,
  FaFileContract,
  FaIdCard,
  FaSignInAlt,
  FaUserTie,
  FaCalendarAlt,
  FaImage,
  FaGlobe,
  FaMale,
  FaFemale,
  FaBuilding,
  FaUpload,
  FaCheckCircle,
  FaSpinner,
} from "react-icons/fa";
import DatePicker, { registerLocale } from "react-datepicker";
import { ar } from "date-fns/locale"; // للغة العربية
import "react-datepicker/dist/react-datepicker.css";
import { showToast } from "../../Constant.js";

export default function SellerSignIn() {
  const { language } = useLanguage();
  const { mode } = useTheme();
  const isRTL = language === "العربية";
  const directionClass = isRTL ? "rtl" : "ltr";
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    passwordHash: "",
    genderId: "",
    dateOfBirth: "",
    seller: {
      storeName: "",
      commercialLicensePath: "",
      sellerIdentityPath: "",
    },
  });
  const [selectedGender, setSelectedGender] = useState("");
  const [uploadStatus, setUploadStatus] = useState({
    commercialLicense: false,
    sellerIdentity: false,
  });
  const [startDate, setStartDate] = useState(
    form.dateOfBirth ? new Date(form.dateOfBirth) : null
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // إذا العربية فعلنا locale
  if (language === "العربية") registerLocale("ar", ar);

  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName =
        language === "العربية" ? "الاسم الكامل مطلوب" : "Full name is required";
    }

    if (!form.email.match(/^\S+@\S+\.\S+$/)) {
      newErrors.email =
        language === "العربية"
          ? "البريد الإلكتروني غير صالح"
          : "Invalid email address";
    }

    if (form.passwordHash.length < 6) {
      newErrors.passwordHash =
        language === "العربية"
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
          : "Password must be at least 6 characters";
    }

    if (!form.seller.storeName.trim()) {
      newErrors.storeName =
        language === "العربية" ? "اسم المتجر مطلوب" : "Store name is required";
    }

    if (!form.genderId) {
      newErrors.gender =
        language === "العربية" ? "يرجى اختيار النوع" : "Please select gender";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("seller.")) {
      const key = name.split(".")[1];
      setForm((prev) => ({
        ...prev,
        seller: { ...prev.seller, [key]: value },
      }));
      // إزالة الخطأ عند التعديل
      if (errors[key]) {
        setErrors((prev) => ({ ...prev, [key]: "" }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
      // إزالة الخطأ عند التعديل
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: "" }));
      }
    }
  };

  const handleGenderSelect = (gender) => {
    setSelectedGender(gender);
    setForm((prev) => ({
      ...prev,
      genderId: gender === "male" ? "1" : gender === "female" ? "2" : "3",
    }));
    // إزالة خطأ النوع
    if (errors.gender) {
      setErrors((prev) => ({ ...prev, gender: "" }));
    }
  };

  const handleFileChange = async (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadStatus((prev) => ({ ...prev, [field]: "uploading" }));

    try {
      const fileUrl = await uploadSellerDocument(file, field);
      console.log("File uploaded successfully:", fileUrl);

      const sellerField =
        field === "commercialLicense"
          ? "commercialLicensePath"
          : "sellerIdentityPath";

      setForm((prev) => ({
        ...prev,
        seller: { ...prev.seller, [sellerField]: fileUrl },
      }));

      setUploadStatus((prev) => ({ ...prev, [field]: "success" }));
    } catch (error) {
      console.error(error);
      setUploadStatus((prev) => ({ ...prev, [field]: "error" }));
      setErrors((prev) => ({
        ...prev,
        [field]:
          language === "العربية" ? "فشل رفع الملف" : "File upload failed",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    const payload = { ...form, roleName: "Seller" };

    try {
      const data = await registerSeller(payload);
      console.log("New seller registered:", data);

      // رسالة نجاح حسب اللغة
      showToast(
        language === "العربية"
          ? "تم تسجيل البائع بنجاح"
          : "Seller registered successfully",
        "success"
      );

      // إعادة تعيين النموذج
      setForm({
        fullName: "",
        email: "",
        passwordHash: "",
        genderId: "",
        dateOfBirth: "",
        seller: {
          storeName: "",
          commercialLicensePath: "",
          sellerIdentityPath: "",
        },
      });
      setSelectedGender("");
      setStartDate(null);
      setUploadStatus({
        commercialLicense: false,
        sellerIdentity: false,
      });
      setErrors({});
    } catch (err) {
      console.error(err);

      let serverMessage = err.message || "Unknown error";

      // ترجمة الأخطاء الشائعة
      const translatedMessage =
        language === "العربية"
          ? serverMessage === "Email already exists"
            ? "البريد الإلكتروني مسجل مسبقًا"
            : serverMessage
          : serverMessage;

      showToast(translatedMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `w-full p-4 ${
    isRTL ? "pr-12" : "pl-12"
  } rounded-xl border-2 transition-all duration-300 focus:ring-3 focus:ring-green-500 focus:border-transparent ${
    mode === "dark"
      ? "bg-gray-800 border-gray-600 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
  } ${
    errors.fullName || errors.email || errors.passwordHash || errors.storeName
      ? "border-red-500"
      : ""
  }`;

  const iconClass = `absolute ${
    isRTL ? "right-4" : "left-4"
  } top-1/2 transform -translate-y-1/2 ${
    mode === "dark" ? "text-green-400" : "text-green-600"
  }`;

  const genderOptionClass = (isSelected) =>
    `flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
      isSelected
        ? "border-green-500 bg-green-50 text-green-600 shadow-md dark:bg-green-900 dark:text-green-200"
        : mode === "dark"
        ? "border-gray-600 bg-gray-700 text-gray-300 hover:border-gray-400"
        : "border-gray-300 bg-white text-gray-600 hover:border-gray-400"
    } ${errors.gender ? "border-red-500" : ""}`;

  const fileUploadClass = (status, hasError) =>
    `w-full border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
      status === "success"
        ? "border-green-500 bg-green-50 text-green-600 dark:bg-green-900 dark:text-green-200"
        : status === "uploading"
        ? "border-yellow-500 bg-yellow-50 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-200"
        : status === "error"
        ? "border-red-500 bg-red-50 text-red-600 dark:bg-red-900 dark:text-red-200"
        : hasError
        ? "border-red-500 bg-red-50 text-red-600 dark:bg-red-900 dark:text-red-200"
        : mode === "dark"
        ? "border-gray-600 bg-gray-700 text-gray-300 hover:border-gray-400"
        : "border-gray-300 bg-gray-50 text-gray-600 hover:border-gray-400"
    }`;

  const datePickerClass = `w-full p-4 ${
    isRTL ? "pr-12" : "pl-12"
  } rounded-xl border-2 transition-all duration-300 focus:ring-3 focus:ring-green-500 focus:border-transparent ${
    mode === "dark"
      ? "bg-gray-800 border-gray-600 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
  } ${errors.dateOfBirth ? "border-red-500" : ""}`;

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className={`${directionClass} min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-50 to-gray-100 dark:from-gray-900 dark:to-gray-800`}
    >
      <div
        className={`max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden ${
          mode === "dark" ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* الجانب - يعتمد على الاتجاه */}
          <div
            className={`hidden lg:flex items-center justify-center p-8 ${
              mode === "dark" ? "bg-green-900" : "bg-green-600"
            }`}
          >
            <div className="text-center text-white">
              <FaStore className="text-6xl mb-4 mx-auto" />
              <h3 className="text-2xl font-bold mb-4">
                {language === "العربية"
                  ? "بيع منتجاتك عالمياً"
                  : "Sell Your Products Globally"}
              </h3>
              <p className="text-green-100 text-lg">
                {language === "العربية"
                  ? "انضم إلى منصتنا وابدأ بيع منتجاتك لملايين العملاء"
                  : "Join our platform and start selling to millions of customers"}
              </p>
            </div>
          </div>

          {/* النموذج */}
          <div className="p-8">
            <div className="text-center mb-8">
              <div
                className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${
                  mode === "dark" ? "bg-green-900" : "bg-green-100"
                } mb-4`}
              >
                <FaUserTie className="text-3xl text-green-600" />
              </div>
              <h2 className="text-3xl font-bold mb-2">
                {language === "العربية"
                  ? "تسجيل البائع"
                  : "Seller Registration"}
              </h2>
              <p
                className={`text-sm ${
                  mode === "dark" ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {language === "العربية"
                  ? "أنشئ متجرك وابدأ رحلة البيع"
                  : "Create your store and start selling journey"}
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* الاسم الكامل */}
              <div className="relative">
                <FaUser className={iconClass} />
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder={
                    language === "العربية" ? "الاسم الكامل" : "Full Name"
                  }
                  className={inputClass}
                  required
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* البريد الإلكتروني */}
              <div className="relative">
                <FaEnvelope className={iconClass} />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={
                    language === "العربية"
                      ? "البريد الإلكتروني"
                      : "Email Address"
                  }
                  className={inputClass}
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              {/* كلمة المرور */}
              <div className="relative">
                <FaLock className={iconClass} />
                <input
                  type="password"
                  name="passwordHash"
                  value={form.passwordHash}
                  onChange={handleChange}
                  placeholder={
                    language === "العربية" ? "كلمة المرور" : "Password"
                  }
                  className={inputClass}
                  required
                />
                {errors.passwordHash && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.passwordHash}
                  </p>
                )}
              </div>

              {/* اسم المتجر */}
              <div className="relative">
                <FaStore className={iconClass} />
                <input
                  type="text"
                  name="seller.storeName"
                  value={form.seller.storeName}
                  onChange={handleChange}
                  placeholder={
                    language === "العربية" ? "اسم المتجر" : "Store Name"
                  }
                  className={inputClass}
                  required
                />
                {errors.storeName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.storeName}
                  </p>
                )}
              </div>

              {/* اختيار النوع */}
              <div>
                <label
                  className={`block text-sm font-medium mb-3 ${
                    mode === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {language === "العربية" ? "اختر النوع" : "Select Gender"}
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <div
                    className={genderOptionClass(selectedGender === "male")}
                    onClick={() => handleGenderSelect("male")}
                  >
                    <FaMale className="text-2xl mb-2" />
                    <span className="text-sm font-medium">
                      {language === "العربية" ? "ذكر" : "Male"}
                    </span>
                  </div>

                  <div
                    className={genderOptionClass(selectedGender === "female")}
                    onClick={() => handleGenderSelect("female")}
                  >
                    <FaFemale className="text-2xl mb-2" />
                    <span className="text-sm font-medium">
                      {language === "العربية" ? "أنثى" : "Female"}
                    </span>
                  </div>

                  <div
                    className={genderOptionClass(selectedGender === "company")}
                    onClick={() => handleGenderSelect("company")}
                  >
                    <FaBuilding className="text-2xl mb-2" />
                    <span className="text-sm font-medium">
                      {language === "العربية" ? "شركة" : "Company"}
                    </span>
                  </div>
                </div>
                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                )}
              </div>

              {/* تاريخ الميلاد */}
              <div className="w-full">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => {
                    setStartDate(date);
                    setForm((prev) => ({ ...prev, dateOfBirth: date }));
                    if (errors.dateOfBirth) {
                      setErrors((prev) => ({ ...prev, dateOfBirth: "" }));
                    }
                  }}
                  className={datePickerClass}
                  placeholderText={
                    language === "العربية" ? "تاريخ الميلاد" : "Date of Birth"
                  }
                  locale={language === "العربية" ? "ar" : undefined}
                  dateFormat="yyyy-MM-dd"
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                  isRTL={isRTL}
                />
                {errors.dateOfBirth && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.dateOfBirth}
                  </p>
                )}
              </div>

              {/* الرخصة التجارية */}
              <div>
                <label
                  className={fileUploadClass(
                    uploadStatus.commercialLicense,
                    errors.commercialLicense
                  )}
                >
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(e, "commercialLicense")}
                    className="hidden"
                    required
                  />
                  {uploadStatus.commercialLicense === "uploading" ? (
                    <FaSpinner className="text-3xl mx-auto mb-2 animate-spin" />
                  ) : (
                    <FaFileContract className="text-3xl mx-auto mb-2" />
                  )}
                  <div className="flex items-center justify-center gap-2">
                    <FaUpload />
                    <span>
                      {language === "العربية"
                        ? "رفع الرخصة التجارية"
                        : "Upload Commercial License"}
                    </span>
                  </div>
                  {uploadStatus.commercialLicense === "success" && (
                    <div className="flex items-center justify-center gap-2 mt-2 text-green-600">
                      <FaCheckCircle />
                      <span>
                        {language === "العربية" ? "تم الرفع" : "Uploaded"}
                      </span>
                    </div>
                  )}
                  {errors.commercialLicense && (
                    <div className="flex items-center justify-center gap-2 mt-2 text-red-600">
                      <span>{errors.commercialLicense}</span>
                    </div>
                  )}
                </label>
              </div>

              {/* هوية البائع */}
              <div>
                <label
                  className={fileUploadClass(
                    uploadStatus.sellerIdentity,
                    errors.sellerIdentity
                  )}
                >
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(e, "sellerIdentity")}
                    className="hidden"
                    required
                  />
                  {uploadStatus.sellerIdentity === "uploading" ? (
                    <FaSpinner className="text-3xl mx-auto mb-2 animate-spin" />
                  ) : (
                    <FaIdCard className="text-3xl mx-auto mb-2" />
                  )}
                  <div className="flex items-center justify-center gap-2">
                    <FaUpload />
                    <span>
                      {language === "العربية"
                        ? "رفع هوية البائع"
                        : "Upload Seller Identity"}
                    </span>
                  </div>
                  {uploadStatus.sellerIdentity === "success" && (
                    <div className="flex items-center justify-center gap-2 mt-2 text-green-600">
                      <FaCheckCircle />
                      <span>
                        {language === "العربية" ? "تم الرفع" : "Uploaded"}
                      </span>
                    </div>
                  )}
                  {errors.sellerIdentity && (
                    <div className="flex items-center justify-center gap-2 mt-2 text-red-600">
                      <span>{errors.sellerIdentity}</span>
                    </div>
                  )}
                </label>
              </div>

              {/* زر التسجيل */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full group relative bg-green-600 hover:bg-green-700 p-4 rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-3 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span className="text-lg">
                      {language === "العربية"
                        ? "جاري التسجيل..."
                        : "Registering..."}
                    </span>
                  </>
                ) : (
                  <>
                    <FaSignInAlt className="transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-lg">
                      {language === "العربية"
                        ? "تسجيل البائع"
                        : "Register Seller"}
                    </span>
                  </>
                )}
              </button>
            </form>

            {/* رابط تسجيل الدخول */}
            <div
              className={`text-center mt-6 pt-6 border-t ${
                mode === "dark" ? "border-gray-700" : "border-gray-300"
              }`}
            >
              <p
                className={`text-sm ${
                  mode === "dark" ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {language === "العربية"
                  ? "لديك حساب بائع؟"
                  : "Already have a seller account?"}{" "}
                <a
                  href="#"
                  className="font-bold text-green-600 hover:text-green-500 transition-colors duration-300"
                >
                  {language === "العربية" ? "سجل الدخول" : "Sign In"}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
