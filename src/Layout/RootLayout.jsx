
import Footer from "../Pages/Footer";
import Navbar from "../Pages/Navbar";
import { Outlet } from "react-router";
// corrected path

const RootLayout = () => {


    return (
        <div>
            <Navbar></Navbar>
            <div >
                <Outlet />
            </div>
            <Footer></Footer>

        </div>
    );
};

export default RootLayout;
