import { Outlet, useNavigation } from "react-router";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";


const MainLayout = () => {
    const navigation = useNavigation();
    const isNavigating = Boolean(navigation.location);
    return (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", gap: "20px" }}>
            <Header />
            <div style={{ flex: "1" }}>
                {isNavigating && <h1>Data Loading</h1>}
                <Outlet />
            </div>
            {/* <div style={{ minHeight: "90vh" }}>
                <Outlet />
            </div> */}
            <Footer />
        </div>
    );
};

export default MainLayout;