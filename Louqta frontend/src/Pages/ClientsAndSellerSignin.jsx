import { useState } from "react";
import ClientsOrSellerSelector from "../Component/CleintsAndSellerSignin/ClientsOrSellerSelector";
import SellerSignIn from "../Component/CleintsAndSellerSignin/SellerSignIn";
import ClientsSignIn from "../Component/CleintsAndSellerSignin/CleintsSignin";

export default function ClientsAndSellerSignIn() {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 bg-gray-50 dark:bg-gray-900 transition">
      {!selectedRole && <ClientsOrSellerSelector onSelect={setSelectedRole} />}
      {selectedRole === "seller" && <SellerSignIn />}
      {selectedRole === "client" && <ClientsSignIn />}
    </div>
  );
}
