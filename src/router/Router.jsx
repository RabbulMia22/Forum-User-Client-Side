import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../pages/Home/Home/Home";
import Membarship from "../pages/Membarship/Membarship";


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
    }
]);
export default router;