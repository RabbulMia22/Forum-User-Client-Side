import React from 'react'
import { Outlet } from 'react-router-dom';
import Logo from '../components/logo/Logo';

function AuthLayout() {
    return (
        <div>
            <div className=" bg-gray-900 ">
                <div className='max-w-7xl mx-auto pt-6'>
                    <Logo/>
                </div>
                <div className="">
                    <div className=''>
                       <Outlet />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AuthLayout;