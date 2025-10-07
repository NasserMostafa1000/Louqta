import { BrowserRouter, Routes, Route } from "react-router-dom";
import ClientsAndSellerSignIn from "./Pages/ClientsAndSellerSignin";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false} // لو اللغة عربية خليها true
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <Routes>
        <Route path="/" element={<ClientsAndSellerSignIn />} />
        {/* هنا ممكن تضيف صفحات تانية */}
      </Routes>
    </BrowserRouter>
  );
}
