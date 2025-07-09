import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../pages/Home/Home/Home";
import Membarship from "../pages/Membarship/Membarship";
import DashboardLayout from "../Layout/DashboardLayout";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../pages/Authentication/Login";
import Register from "../pages/Authentication/Register";
import MyProfile from "../pages/Dashboard/Userdashboard/MyProfile";
import AddPost from "../pages/Dashboard/Userdashboard/AddPost";
import MyPosts from "../pages/Dashboard/Userdashboard/MyPosts";
import PostDetails from "../pages/PostDetails/PostDetails";



const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout />,
        children: [
            {
               path: "/", 
               element: <Home />
            },
             {
               path: "/membership", 
               element: <Membarship />
            },
            {
                path: "post/:id",
                element: <PostDetails />
            }
        ]
    },
    {
        path: '/',
        element: <AuthLayout />,
        children: [
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'register',
                element: <Register />
            },

        ]
    },
    {
        path: "dashboard",
        element:<DashboardLayout />,
        children: [
            {
                path: "myprofile",
                element:<MyProfile />
            },
            {
                path: "addpost",
                element: <AddPost />
            },
            {
                path: "myposts",
                element:<MyPosts />
            }
        ]
    }
]);
export default router;