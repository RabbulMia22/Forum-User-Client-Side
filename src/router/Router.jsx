import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../pages/Home/Home/Home";
import DashboardLayout from "../Layout/DashboardLayout";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../pages/Authentication/Login";
import Register from "../pages/Authentication/Register";
import MyProfile from "../pages/Dashboard/Userdashboard/MyProfile";
import AddPost from "../pages/Dashboard/Userdashboard/AddPost";
import MyPosts from "../pages/Dashboard/Userdashboard/MyPosts";
import PostDetails from "../pages/PostDetails/PostDetails";
import MembershipPage from "../pages/Payments/MembershipPage";
import MakeAdmin from "../pages/MakeAdmin/MakeAdmin";
import AdminRoute from "../privateRoutes/AdminRoute";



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
                path: "post/:id",
                element: <PostDetails />
            },
            {
                path: "membership",
                element: <MembershipPage />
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
        element: <DashboardLayout />,
        children: [
            {
                path: "myprofile",
                element: <MyProfile />
            },
            {
                path: "addpost",
                element: <AddPost />
            },
            {
                path: "myposts",
                element: <MyPosts />
            },
            {
                path: "makeadmin",
                element: <AdminRoute>
                    <MakeAdmin />
                </AdminRoute>
            }
        ]
    }
]);
export default router;