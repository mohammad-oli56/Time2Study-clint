import { Outlet } from 'react-router';
import Navbae_2 from '../Pages/Navbae_2';
import Sidebar from '../Components/Sidebar';

const Dashboardlayout = () => {
    return (
        <div>
            <Navbae_2></Navbae_2>
            <div className='flex gap-3.5'>
                <Sidebar></Sidebar>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Dashboardlayout;