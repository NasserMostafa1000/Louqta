import { useLanguage } from "../../Context/LangContext";
import { useTheme } from "../../Context/ThemeContext";

// استيراد الأيقونات
import { FaUser, FaStore, FaShoppingCart, FaUserTie } from "react-icons/fa";

export default function ClientsOrSellerSelector({ onSelect }) {
  const { language } = useLanguage();
  const { mode } = useTheme();

  const containerClass = `min-h-screen flex items-center justify-center p-4 ${
    mode === "dark"
      ? "bg-gradient-to-br from-gray-900 to-gray-800"
      : "bg-gradient-to-br from-blue-50 to-yellow-50"
  }`;

  const cardClass = `flex flex-col items-center justify-center w-full max-w-xs h-64 p-6 rounded-2xl shadow-2xl cursor-pointer transition-all duration-500 transform hover:scale-105 hover:shadow-xl ${
    mode === "dark"
      ? "bg-gray-800 border border-gray-700 text-white hover:bg-gray-750"
      : "bg-white border border-gray-200 text-gray-800 hover:bg-gray-50"
  }`;

  const iconContainerClass = `flex items-center justify-center w-20 h-20 rounded-full mb-4 transition-all duration-300`;

  return (
    <div className={containerClass}>
      <div className="text-center w-full max-w-4xl">
        {/* العنوان الرئيسي */}
        <div className="mb-12">
          <h1
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              mode === "dark" ? "text-white" : "text-gray-800"
            }`}
          >
            {language === "العربية" ? "مرحباً بك!" : "Welcome!"}
          </h1>
          <p
            className={`text-lg md:text-xl ${
              mode === "dark" ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {language === "العربية"
              ? "اختر نوع الحساب الذي تريد إنشاءه"
              : "Choose the type of account you want to create"}
          </p>
        </div>

        {/* بطاقات الاختيار */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          {/* بطاقة العميل */}
          <div className={cardClass} onClick={() => onSelect("client")}>
            <div
              className={`${iconContainerClass} ${
                mode === "dark"
                  ? "bg-blue-900 text-blue-400"
                  : "bg-blue-100 text-blue-600"
              } group-hover:bg-blue-200`}
            >
              <FaShoppingCart className="text-3xl" />
            </div>
            <h3 className="text-2xl font-bold mb-2">
              {language === "العربية" ? "عميل" : "Client"}
            </h3>
            <p className="text-center text-sm leading-relaxed">
              {language === "العربية"
                ? "اشتري منتجاتك المفضلة واستمتع بتجربة تسوق فريدة"
                : "Buy your favorite products and enjoy a unique shopping experience"}
            </p>
            <div
              className={`mt-4 px-4 py-2 rounded-full text-sm font-semibold ${
                mode === "dark"
                  ? "bg-blue-600 text-white"
                  : "bg-blue-500 text-white"
              }`}
            >
              {language === "العربية" ? "ابدأ التسوق" : "Start Shopping"}
            </div>
          </div>

          {/* فاصل مرئي */}
          <div
            className={`hidden md:flex items-center justify-center ${
              mode === "dark" ? "text-gray-600" : "text-gray-400"
            }`}
          >
            <div
              className={`h-32 w-px ${
                mode === "dark" ? "bg-gray-600" : "bg-gray-300"
              }`}
            ></div>
          </div>

          <div
            className={`md:hidden my-4 ${
              mode === "dark" ? "text-gray-600" : "text-gray-400"
            }`}
          >
            <div
              className={`w-32 h-px ${
                mode === "dark" ? "bg-gray-600" : "bg-gray-300"
              }`}
            ></div>
          </div>

          {/* بطاقة البائع */}
          <div className={cardClass} onClick={() => onSelect("seller")}>
            <div
              className={`${iconContainerClass} ${
                mode === "dark"
                  ? "bg-green-900 text-green-400"
                  : "bg-green-100 text-green-600"
              } group-hover:bg-green-200`}
            >
              <FaStore className="text-3xl" />
            </div>
            <h3 className="text-2xl font-bold mb-2">
              {language === "العربية" ? "بائع" : "Seller"}
            </h3>
            <p className="text-center text-sm leading-relaxed">
              {language === "العربية"
                ? "بيع منتجاتك ووسع نشاطك التجاري لعملاء جدد"
                : "Sell your products and expand your business to new customers"}
            </p>
            <div
              className={`mt-4 px-4 py-2 rounded-full text-sm font-semibold ${
                mode === "dark"
                  ? "bg-green-600 text-white"
                  : "bg-green-500 text-white"
              }`}
            >
              {language === "العربية" ? "ابدأ البيع" : "Start Selling"}
            </div>
          </div>
        </div>

        {/* معلومات إضافية */}
        <div
          className={`mt-12 max-w-2xl mx-auto p-6 rounded-xl ${
            mode === "dark"
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200 shadow-lg"
          }`}
        >
          <h3
            className={`text-lg font-semibold mb-3 ${
              mode === "dark" ? "text-white" : "text-gray-800"
            }`}
          >
            {language === "العربية" ? "ماذا تختار؟" : "What to choose"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div
              className={`p-3 rounded-lg ${
                mode === "dark" ? "bg-gray-750" : "bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <FaShoppingCart
                  className={`${
                    mode === "dark" ? "text-blue-400" : "text-blue-600"
                  }`}
                />
                <span className="font-semibold">
                  {language === "العربية" ? "عميل" : "Client"}
                </span>
              </div>
              <p
                className={mode === "dark" ? "text-gray-300" : "text-gray-600"}
              >
                {language === "العربية"
                  ? "مثالي للمشتريات الشخصية والمتابعة العروض"
                  : "Ideal for personal purchases and following offers"}
              </p>
            </div>
            <div
              className={`p-3 rounded-lg ${
                mode === "dark" ? "bg-gray-750" : "bg-green-50"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <FaStore
                  className={`${
                    mode === "dark" ? "text-green-400" : "text-green-600"
                  }`}
                />
                <span className="font-semibold">
                  {language === "العربية" ? "بائع" : "Seller"}
                </span>
              </div>
              <p
                className={mode === "dark" ? "text-gray-300" : "text-gray-600"}
              >
                {language === "العربية"
                  ? "مثالي للشركات والأفراد الراغبين في البيع"
                  : "Ideal for businesses and individuals who want to sell"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
