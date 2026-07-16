import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { HomePage } from "./pages/HomePage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { AuctionPage } from "./pages/AuctionPage";
import { SellerDashboardPage } from "./pages/SellerDashboardPage";
import { UserProfilePage } from "./pages/UserProfilePage";
import { AuthPage } from "./pages/AuthPage";
import { CommunityPage } from "./pages/CommunityPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "marketplace", Component: MarketplacePage },
      { path: "product/:id", Component: ProductDetailPage },
      { path: "auction", Component: AuctionPage },
      { path: "seller", Component: SellerDashboardPage },
      { path: "profile", Component: UserProfilePage },
      { path: "auth", Component: AuthPage },
      { path: "community", Component: CommunityPage },
    ],
  },
]);
