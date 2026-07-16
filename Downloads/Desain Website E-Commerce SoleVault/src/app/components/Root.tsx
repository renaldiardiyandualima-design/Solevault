import { Outlet, useLocation } from "react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const NO_FOOTER_ROUTES = ["/auth", "/seller", "/profile"];

export function Root() {
  const location = useLocation();
  const showFooter = !NO_FOOTER_ROUTES.some((r) => location.pathname.startsWith(r));

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Navbar />
      <Outlet />
      {showFooter && <Footer />}
    </div>
  );
}
