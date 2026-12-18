"use client"
import React from 'react'
import NewNavbar from '@/Layout/NewNavbar'
import { usePathname } from 'next/navigation'

function LayoutWrapper({children}) {
    const pathName =usePathname();
    const hiddenNavbarRoutes = ["/google-ads", "/video-production", "/mumbai"];
    const hideNavbar = hiddenNavbarRoutes.includes(pathName);
  return (
    <div>
        {!hideNavbar && <NewNavbar />}
       {children}
    </div>
  )
}

export default LayoutWrapper;
