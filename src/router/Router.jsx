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
import UserRoute from "../privateRoutes/UserRoute";
import Routers from "../privateRoutes/Routers";
import DashboardHome from "../components/DashboardHome/DashboardHome";
import AdminProfile from "../pages/Dashboard/Admindashboard/AdminProfile";
import MakeAnnouncement from "../pages/Announcement/MakeAnnouncement";
import AnnounceDetails from "../pages/AccounceDetails/AnnounceDetails";
import AllAnnounce from "../pages/AllAnnounce/AllAnnounce";
import CommentsPage from "../components/CommentsPage/CommentsPage";
import AdminReportsPage from "../pages/Dashboard/Admindashboard/AdminReportsPage";
import AllUser from "../pages/Dashboard/Admindashboard/AllUser";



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
                path: "announcement/:id",
                element: <AnnounceDetails />
            },
            {
                path: "membership",
                element: <Routers>
                    <MembershipPage />
                </Routers>
            },
             {
                path: "allannouncement",
                element: <AllAnnounce />
            },
            {
                path: "comment/:postId",
                element: <CommentsPage />
            },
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
                index: true,   // This means '/dashboard' path (default dashboard page)
                element: <DashboardHome />
            },
            {
                path: "myprofile",
                element: <UserRoute>
                    <MyProfile />
                </UserRoute>
            },
            {
                path: "addpost",
                element: <UserRoute>
                    <AddPost />
                </UserRoute>
            },
            {
                path: "myposts",
                element: <UserRoute>
                    <MyPosts />
                </UserRoute>
            },
            {
                path: "makeadmin",
                element: <AdminRoute>
                    <MakeAdmin />
                </AdminRoute>
            },
            {
                path: "adminprofile",
                element: <AdminRoute>
                    <AdminProfile />
                </AdminRoute>
            },
             {
                path: "announcement",
                element: <AdminRoute>
                    <MakeAnnouncement />
                </AdminRoute>
            },
            {
                path: "reports",
                element: <AdminRoute>
                    <AdminReportsPage />
                </AdminRoute>
            },
            {
                path: "allusers",
                element: <AdminRoute>
                    <AllUser />
                </AdminRoute>
            },
            
        ]
    }
]);
export default router;