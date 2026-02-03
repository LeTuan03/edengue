
import React, {Suspense} from "react";
import LandingPage from "@pages/LandingPage";
import Assess from "@pages/LandingPage/Assess";
import Project from "@pages/LandingPage/Project";
import Single from "@pages/LandingPage/Single";
import Category from "@pages/LandingPage/Category";
import LandingLayout from "@pages/LandingPage/Layout/Layout/LandingLayout";

export const landingRoutes = {
    path: "/",
    element: <LandingLayout/>,
    children: [
        {
            path: "/landing-page",
            async lazy() {
                return {
                    element: (
                        <Suspense fallback={<div>Loading...</div>}>
                            <LandingPage/>
                        </Suspense>
                    ),
                };
            },
        },
        {
            path: "/danh-gia-nguy-co",
            async lazy() {
                return {
                    element: (
                        <Suspense fallback={<div>Loading...</div>}>
                            <Assess/>
                        </Suspense>
                    ),
                };
            },
        },
        {
            path: "/project-infomation/:slug",
            async lazy() {
                return {
                    element: (
                        <Suspense fallback={<div>Loading...</div>}>
                            <Project/>
                        </Suspense>
                    ),
                };
            },
        },

        {
            path: "/single/:slug",
            element: <Suspense fallback={<div>Loading...</div>}><Single/></Suspense>,
        },
        {
            path: "/category/:slug",
            async lazy() {
                return {
                    element: (
                        <Suspense fallback={<div>Loading...</div>}>
                            <Category/>
                        </Suspense>
                    ),
                };
            },
        },
    ],
};
