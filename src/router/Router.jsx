import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../pages/Home/Home/Home";
import Membarship from "../pages/Membarship/Membarship";
import DashboardLayout from "../Layout/DashboardLayout";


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
            }
        ]
    },
    {
        path: "dashboard",
        element:<DashboardLayout />,
    }
]);
export default router;