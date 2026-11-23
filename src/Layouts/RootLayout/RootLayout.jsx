import { Outlet } from "react-router";
import NavBar from "../../Components/Shared/NavBar/NavBar.jsx";
import Footer from "../../Components/Shared/Footer/Footer.jsx";

export default function RootLayout() {
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
}
