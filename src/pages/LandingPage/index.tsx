import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import Category from "./Category";
import './LandingStyle.scss';
import LandingLayout from "@pages/LandingPage/Layout/LandingLayout";

function DefaultLayout() {
    return (
        <>
            {/*<LandingLayout>*/}
            {/*<Header />*/}
            <Home/>
            {/*<Footer />*/}
            {/*</LandingLayout>*/}
        </>
    )
}

export default DefaultLayout;
