import React from "react";
import {Outlet} from "react-router-dom";
import Footer from "@pages/LandingPage/Footer";
import Header from "@pages/LandingPage/Header";

const LandingLayout: React.FC = () => {
    return (
        <>
            <div className="landing-page">
                <Header/>
                <main className="landing-content">
                    <Outlet/>
                </main>
                <Footer/>
            </div>
        </>
    );
};

export default LandingLayout;
