import { Outlet } from "react-router";

const AuthLayout = () => {
  // TODO: পরে authentication logic যোগ করব
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <div>Not authenticated</div>;
  }

  return <Outlet />;
};

export default AuthLayout;
