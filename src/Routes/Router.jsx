import React from "react";
import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import MainSide from "../Components/MainSide";
import LeftSide from "../Components/LeftSide";
import ToyDetails from "../Components/ToyDetails";
import CategoryToys from "../Pages/CategoryToys";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layouts/AuthLayout";
import PrivateRoute from "../Provider/PrivateRoute";
import Loading from "../Pages/Loading";
import Profile from "../Pages/Profile";
import ProfileName from "../Pages/ProfileName";
import ProfileForm from "../Pages/ProfileForm";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayouts />,
        children: [
            {
                path: "/",
                element: <MainSide />,
                loader: () => fetch("/ToysData.json"),
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: "/category/:id",
                element: <CategoryToys />,
                loader: () => fetch("/ToysData.json"),
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: "/leftSide",
                element: <LeftSide />,
            },
        ],
    },
    {
        path: "/toyDetails/:id",
        loader: () => fetch("/ToysData.json"),
        hydrateFallbackElement: <Loading></Loading>,
        element: <PrivateRoute>
            <ToyDetails />
        </PrivateRoute>,
    },
    {
        path: "/auth",
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: "/auth/login",
                element: <Login></Login>
            },
            {
                path: "/auth/register",
                element: <Register></Register>
            }
        ]
    },
    {
        path: "/profile",
        element: <PrivateRoute>
            <Profile></Profile>
        </PrivateRoute>,
        children: [
            {
                path: "/profile",
                element: <ProfileName></ProfileName>,
            },
            {
                path: "/profile/form",
                element: <ProfileForm></ProfileForm>
            }
        ]
    },
    {
        path: "/*",
        element: <ErrorPage></ErrorPage>
    },
]);

export default router;
