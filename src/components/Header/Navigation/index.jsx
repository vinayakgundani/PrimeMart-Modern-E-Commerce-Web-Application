import { RiMenu2Line } from "react-icons/ri";

import { IoIosArrowDown } from "react-icons/io";
import { Link } from "react-router-dom";
import { HiOutlineRocketLaunch } from "react-icons/hi2";
import CategoryPanel from "./CategoryPanel";

import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import Menudesign from "./Menudesign";

function Navigation() {
  return (
    <>
    <nav>
    <div className="container flex items-center gap-16">
    <div className="col_1 flex items-center py-2 w-[20%]">
         
<CategoryPanel />

    </div>

    <div className="col_2 w-[60%]">
      <Menudesign />
    </div>

    <div className="col_3 w-[20%] ">
    

<p className="text-[14px] font-[500] flex items-center justify-center gap-3 mb-auto mt-auto"> 
  <HiOutlineRocketLaunch size={21} />
  Free International Delivery</p>
    </div>
    
  </div>
  </nav>

      
    </>
  
  );
  
}   

export default Navigation;