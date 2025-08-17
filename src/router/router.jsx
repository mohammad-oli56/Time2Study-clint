import {
    createBrowserRouter,
    RouterProvider,
} from "react-router";
import RootLayout from "../Layout/RootLayout";
import Login from "../Authentication/Login";
import Signup from "../Authentication/Signup";
import Home from "../Pages/Home";
import Dashboardlayout from "../Layout/Dashboardlayout";
import First from "../User_Dash_components/First";
import My_Bookings from "../User_Dash_components/My_Bookings";
import Creat_note from "../User_Dash_components/Creat_note";
import My_note from "../User_Dash_components/My_note";
import My_materials from "../User_Dash_components/My_materials";
import CreatSession from '../Tutor_Dash_componentes/CreatSession';
import MySession from '../Tutor_Dash_componentes/MySession'
// import UploadMaterials from '../Tutor_Dash_componentes/UploadMaterials';
import ViewMaterials from '../Tutor_Dash_componentes/ViewMaterials';
import UploadMaterials from "../Tutor_Dash_componentes/UploadMaterials";
import All_materials from '../Admin_dash_components/All_materials'
import AllSessions from '../Admin_dash_components/AllSessions'
import AllUsers from '../Admin_dash_components/AllUsers'
import Requests from '../Admin_dash_components/Requests'
import Private from "../Private/Private";
import All_session from "../Components/All_session";
import Details from "../Components/Details";
import Upload from "../Tutor_Dash_componentes/Upload";
import Adminroute from "./Adminroute";
import CoustomerRoute from "./CoustomerRoute";
import TutorRoute from "./TutorRoute";
import BecomeTutorForm from "../User_Dash_components/BecomeTutorForm";
import AllTutors from "../Components/AllTutors";
import Session_Request from "../Admin_dash_components/Session_Request";
import Reject from "../Tutor_Dash_componentes/Reject";
import StudentDetails from "../User_Dash_components/StudentDetails";
import Helpcenter from "../Components/Helpcenter";
import Errorpage from "../Components/Errorpage"
import OverviewPage from "../Components/Overview";


const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout></RootLayout>,
        errorElement:<Errorpage></Errorpage>,
        children: [
            {
                index: true,
                path: '/',
                Component: Home,
                loader: () => fetch(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`)
            },
            {
                path: '/all-session',
                element: <All_session></All_session>,
                loader: () => fetch(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`)
            },
            {
                path: '/details/:id',
                loader: ({ params }) => fetch(`${import.meta.env.VITE_SERVER_URL}/sesstion-byid/${params.id}`),
                element: <Details></Details>
            },
            {
                path: '/tutors',
                element: <AllTutors></AllTutors>
            }
        ]
    },
    {
        path: '/login',
        Component: Login
    },
    {
        path: "/signup",
        Component: Signup
    },
    {
        path: '/dashboard',
        element: <Private><Dashboardlayout></Dashboardlayout></Private>,
         errorElement:<Errorpage></Errorpage>,
        children: [
            {
                path: '',
                index: true,
               element:<First></First>,
            },
            // ------------student
            {
                path: '/dashboard/mybookings',
                element: <My_Bookings></My_Bookings>
            },
            {
                path: '/dashboard/crearnote',
                element: <Creat_note></Creat_note>
            },
            {
                path: '/dashboard/mynote',
                element: <My_note></My_note>
            },
            {
                path: '/dashboard/materials',
                element: <My_materials></My_materials>
            },
            {
                path: '/dashboard/becometutor',
                element: <BecomeTutorForm></BecomeTutorForm>
            },
            {
                path: '/dashboard/details/:id',
                loader: ({ params }) => fetch(`${import.meta.env.VITE_SERVER_URL}/sesstion-byid/${params.id}`),
                element:<StudentDetails></StudentDetails>
            },
            // --------------- tutor
            {
                path: '/dashboard/creatsession',
                element: <CreatSession></CreatSession>
                //<Private><TutorRoute></TutorRoute></Private>
            },
            {
                path: '/dashboard/mysession',
                element: <MySession></MySession>
            },
            {
                path: '/dashboard/upload',
                element: <UploadMaterials></UploadMaterials>
            },
            {
                path: '/dashboard/viewmaterials',
                element: <ViewMaterials></ViewMaterials>
            },
            {
                path: '/dashboard/upload/:id',
                element: <Upload></Upload>,
                loader: ({ params }) =>
                    fetch(`${import.meta.env.VITE_SERVER_URL}/upload/${params.id}`)
            },
            {
                path: '/dashboard/reject',
                element: <Reject></Reject>
            },
            //------------------- admin
            {
                path: '/dashboard/viewAllmaterials',
                element: <Adminroute><All_materials></All_materials></Adminroute>,
                loader: () => fetch(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`)
            },
            {
                path: '/dashboard/admonsession',
                element: <Adminroute><AllSessions></AllSessions></Adminroute>,
                loader: () => fetch(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`)
            },
            {
                path: '/dashboard/viewAllusers',
                element: <Adminroute><AllUsers></AllUsers></Adminroute>
            },
            {
                path: '/dashboard/request',
                element: <Adminroute><Requests></Requests></Adminroute>
            },
            {
                path: '/dashboard/session-request',
                element: <Adminroute><Session_Request></Session_Request></Adminroute>,
                loader: () => fetch(`${import.meta.env.VITE_SERVER_URL}/sessions-allget`)
            },
            // ------------
           {
            path:'/dashboard/help',
            element:<Helpcenter></Helpcenter>
           },
           {
            path:'/dashboard/overview',
            element:<OverviewPage></OverviewPage>
           },
           {
            path:'/dashboard/profile',
            element:<First></First>
           }
        ]
    }
]);

export default router;