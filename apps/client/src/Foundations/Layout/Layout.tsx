import { Outlet } from "react-router-dom";
import Header from "../Header";

const Layout = () => {
  return (
    <div className="max-w-[1000px] mx-auto px-5 flex flex-col min-h-screen">
      <Header />

      <div className="flex-1">
        <Outlet />
      </div>

      <footer>
        <div className="text-center py-2 text-xs text-neutral-400">
          Made by kychann
        </div>
      </footer>
    </div>
  );
};

export default Layout;

