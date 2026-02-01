import { Outlet, useLocation } from "react-router-dom";
import PhoneFrame from "./PhoneFrame";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";

const hideNavFor: Array<(path: string) => boolean> = [
  (p) => p.startsWith("/login"),
  (p) => p.startsWith("/college-selection"),
  (p) => p.startsWith("/verification"),
];

export default function MainLayout() {
  const location = useLocation();
  const showBottomNav = !hideNavFor.some((fn) => fn(location.pathname));

  return (
    <PhoneFrame>
      <TopBar />
      <main className="px-4 pb-28 pt-4">
        <Outlet />
      </main>
      {showBottomNav ? <BottomNav /> : null}
    </PhoneFrame>
  );
}

