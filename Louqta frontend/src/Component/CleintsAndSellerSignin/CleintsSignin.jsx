import { useLanguage } from "../../Context/LangContext";
import { useTheme } from "../../Context/ThemeContext";
import { useState, useCallback } from "react";
import { registerClient } from "../../Services/ClientsAndSellerSignin.js";

// استيراد الأيقونات
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaCalendarAlt,
  FaSignInAlt,
  FaUserPlus,
  FaShoppingCart,
  FaBuilding,
  FaMale,
  FaFemale,
  FaCamera,
  FaSpinner,
} from "react-icons/fa";
import { showToast, StoreNameEn } from "../../Constant.js";
import DatePicker, { registerLocale } from "react-datepicker";
import { ar } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";

export default function ClientsSignIn() {
  const { language } = useLanguage();
  const { mode } = useTheme();

  // تسجيل locale للغة العربية
  if (language === "العربية") registerLocale("ar", ar);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    passwordHash: "",
    genderId: "",
    dateOfBirth: null,
    profileImage: null,
  });

  const [selectedGender, setSelectedGender] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // التحقق من صحة النموذج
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

    if (!form.genderId) {
      newErrors.gender =
        language === "العربية" ? "يرجى اختيار النوع" : "Please select gender";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      // إزالة الخطأ عند التعديل
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: "" }));
      }
    },
    [errors]
  );

  const handleGenderSelect = useCallback(
    (gender) => {
      setSelectedGender(gender);
      setForm((prev) => ({
        ...prev,
        genderId: gender === "male" ? "1" : gender === "female" ? "2" : "3",
      }));
      if (errors.gender) {
        setErrors((prev) => ({ ...prev, gender: "" }));
      }
    },
    [errors]
  );

  const handleDateChange = useCallback(
    (date) => {
      setStartDate(date);
      const dateString = date ? date.toISOString().split("T")[0] : "";
      setForm((prev) => ({ ...prev, dateOfBirth: dateString }));
      if (errors.dateOfBirth) {
        setErrors((prev) => ({ ...prev, dateOfBirth: "" }));
      }
    },
    [errors]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    const payload = {
      ...form,
      roleName: "Client",
      seller: {
        storeName: null,
        commercialLicensePath: null,
        sellerIdentityPath: null,
      },
    };

    try {
      const data = await registerClient(payload);

      // عرض رسالة نجاح
      showToast(
        language === "العربية" ? "تم التسجيل بنجاح" : "Registered successfully",
        "success"
      );

      // إعادة تعيين النموذج
      setForm({
        fullName: "",
        email: "",
        passwordHash: "",
        genderId: "",
        dateOfBirth: null,
        profileImage: null,
      });
      setSelectedGender("");
      setStartDate(null);
      setErrors({});
    } catch (err) {
      // err.message هتحمل رسالة الخطأ من registerClient
      showToast(
        language === "العربية"
          ? `هذا الحساب موجود من قبل`
          : `Email Already exists in our database`,
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const isRTL = language === "العربية";

  const inputClass = `w-full p-4 rounded-xl border-2 transition-all duration-300 focus:ring-3 focus:ring-blue-500 focus:border-transparent ${
    mode === "dark"
      ? "bg-gray-800 border-gray-600 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
  } ${isRTL ? "pr-12" : "pl-12"}`;

  const iconClass = `absolute top-1/2 transform -translate-y-1/2 ${
    mode === "dark" ? "text-blue-400" : "text-blue-600"
  } ${isRTL ? "right-4" : "left-4"}`;

  const genderOptionClass = (isSelected) =>
    `flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
      isSelected
        ? "border-blue-500 bg-blue-50 text-blue-600 shadow-md dark:bg-blue-900 dark:text-blue-200"
        : mode === "dark"
        ? "border-gray-600 bg-gray-700 text-gray-300 hover:border-gray-400"
        : "border-gray-300 bg-white text-gray-600 hover:border-gray-400"
    }`;

  const datePickerClass = `w-full p-4 rounded-xl border-2 transition-all duration-300 ${
    mode === "dark"
      ? "bg-gray-800 border-gray-600 text-white"
      : "bg-white border-gray-300 text-gray-900"
  }`;

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-gray-100 dark:from-gray-900 dark:to-gray-800"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div
        className={`max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden ${
          mode === "dark" ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* الجانب الأيسر - الصورة */}
          <div
            className={`hidden lg:flex items-center justify-center p-8 ${
              mode === "dark" ? "bg-blue-900" : "bg-blue-600"
            } ${isRTL ? "lg:order-2" : ""}`}
          >
            <div className="text-center text-white">
              <FaShoppingCart className="text-6xl mb-4 mx-auto" />
              <h3 className="text-2xl font-bold mb-4">{StoreNameEn}</h3>
              <p className="text-blue-100">
                {language === "العربية"
                  ? "انضم إلى آلاف العملاء واستمتع بتجربة تسوق فريدة"
                  : "Join thousands of customers and enjoy unique shopping experience"}
              </p>
            </div>
          </div>

          {/* الجانب الأيمن - النموذج */}
          <div className={`p-8 ${isRTL ? "lg:order-1" : ""}`}>
            <div className="text-center mb-8">
              <div
                className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${
                  mode === "dark" ? "bg-blue-900" : "bg-blue-100"
                } mb-4`}
              >
                <FaUserPlus className="text-3xl text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold mb-2">
                {language === "العربية"
                  ? "تسجيل العميل الجديد"
                  : "New Client Registration"}
              </h2>
              <p
                className={`text-sm ${
                  mode === "dark" ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {language === "العربية"
                  ? "أنشئ حسابك وابدأ رحلة التسوق"
                  : "Create your account and start shopping journey"}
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
                  className={`${inputClass} ${
                    errors.fullName ? "border-red-500" : ""
                  }`}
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
                  className={`${inputClass} ${
                    errors.email ? "border-red-500" : ""
                  }`}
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
                  className={`${inputClass} ${
                    errors.passwordHash ? "border-red-500" : ""
                  }`}
                  required
                />
                {errors.passwordHash && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.passwordHash}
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
                  {/* ذكر */}
                  <div
                    className={genderOptionClass(selectedGender === "male")}
                    onClick={() => handleGenderSelect("male")}
                  >
                    <FaMale className="text-2xl mb-2" />
                    <span className="text-sm font-medium">
                      {language === "العربية" ? "ذكر" : "Male"}
                    </span>
                  </div>

                  {/* أنثى */}
                  <div
                    className={genderOptionClass(selectedGender === "female")}
                    onClick={() => handleGenderSelect("female")}
                  >
                    <FaFemale className="text-2xl mb-2" />
                    <span className="text-sm font-medium">
                      {language === "العربية" ? "أنثى" : "Female"}
                    </span>
                  </div>

                  {/* شركة */}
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
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    mode === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {language === "العربية" ? "تاريخ الميلاد" : "Date of Birth"}
                </label>
                <DatePicker
                  selected={startDate}
                  onChange={handleDateChange}
                  className={`${datePickerClass} ${
                    errors.dateOfBirth ? "border-red-500" : ""
                  }`}
                  placeholderText={
                    language === "العربية"
                      ? "اختر تاريخ الميلاد"
                      : "Select date of birth"
                  }
                  locale={language === "العربية" ? "ar" : undefined}
                  dateFormat="yyyy-MM-dd"
                  showMonthDropdown
                  showYearDropdown
                  dropdownMode="select"
                  maxDate={new Date()}
                  minDate={
                    new Date(
                      new Date().setFullYear(new Date().getFullYear() - 100)
                    )
                  }
                />
                {errors.dateOfBirth && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.dateOfBirth}
                  </p>
                )}
              </div>

              {/* زر التسجيل */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full group relative bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-3 ${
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
                        ? "إنشاء الحساب"
                        : "Create Account"}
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
                  ? "لديك حساب بالفعل؟"
                  : "Already have an account?"}{" "}
                <a
                  href="/login"
                  className="font-bold text-blue-600 hover:text-blue-500 transition-colors duration-300"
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
