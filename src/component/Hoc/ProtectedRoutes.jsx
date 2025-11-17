import { useState } from "react";
import Dashboard from "./DashBoard";
import { WithAuth } from "./WithAuth";
function ProtectedRoutes() {
  const [auth, setAuth] = useState(false);
  const ProtectedDashboard = WithAuth(Dashboard);

  return (
    <>
      <button onClick={() => setAuth(true)}>Login</button>
      <button onClick={() => setAuth(false)}>Logout</button>
      <ProtectedDashboard auth={auth} />
    </>
  );
}

export default ProtectedRoutes;
