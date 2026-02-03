import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import {Outlet} from "react-router-dom";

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
