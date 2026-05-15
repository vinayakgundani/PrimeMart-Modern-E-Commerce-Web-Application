import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';

import { MdOutlineClose } from "react-icons/md";
import { CiSquarePlus } from "react-icons/ci";
import './style.css';

import { CiSquareMinus } from "react-icons/ci";
import { RiMenu2Line } from "react-icons/ri";

import { IoIosArrowDown } from "react-icons/io";
import { Link } from "react-router-dom";

export default function CategoryPanel() {
  const [open, setOpen] = React.useState(false);

  const [submenuindex, setsubmenuindex] = React.useState(null);
  const [innersubmenuindex, setinnersubmenuindex] = React.useState(null);

  const opensubmenu = (index) => {
    if (submenuindex === index) {
      setsubmenuindex(null);
      return;
    } else {
      setsubmenuindex(index);
    }

  }

  const openinnersubmenu = (index) => {
    if (innersubmenuindex === index) {
      setinnersubmenuindex(null);
      return;
    } else {
      setinnersubmenuindex(index);
    }

  }

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" className="category-panel">

      <div className="flex items-center justify-between p-5 border-b">
        <h3 className="font-[500] text-[16px]">
          Shop By Categories
        </h3>

        <MdOutlineClose
          size={21}
          className="cursor-pointer"
          onClick={() => {
            toggleDrawer(false)();
            opensubmenu(null);
            openinnersubmenu(null);
          }}
        />

      </div>

      <div className='scroll'>
        <ul >
          <li className="list-none flex items-center justify-center border-b py-1 relative flex-col">
            <Link to="/fashion" className='link w-full !text-left  !justify-start !px-3 transition'>
              <Button className='w-full !text-left font-[600] text-[14px] !justify-start !px-3 !text-[rgba(0,0,0,0.8)]'>
                Fashion
              </Button>
            </Link>

            {
              submenuindex === 0
                ? <CiSquareMinus
                  className="absolute top-[16px] right-[15px] cursor-pointer"
                  size={18}
                  onClick={() => opensubmenu(0)}
                />
                : <CiSquarePlus
                  className="absolute top-[16px] right-[15px] cursor-pointer"
                  size={18}
                  onClick={() => opensubmenu(0)}
                />
            }






            {submenuindex === 0 && <ul className='sub-menu  pl-3 w-full'>
              <li className='list-none relative flex items-center justify-center border-b py-2 flex-col'>

                <Link to="/fashion" className='link w-full !text-left  !justify-start !px-3 transition'>
                  <Button className='w-full !text-left text-[14px] !justify-start !px-3 font-[600] !text-[rgba(0,0,0,0.8)]'>
                    Apparel
                  </Button>
                </Link>


                {innersubmenuindex === 0
                  ? <CiSquareMinus
                    className="absolute top-[16px] right-[15px] cursor-pointer"
                    size={18}
                    onClick={() => openinnersubmenu(0)}
                  />
                  : <CiSquarePlus
                    className="absolute top-[16px] right-[15px] cursor-pointer"
                    size={18}
                    onClick={() => openinnersubmenu(0)}
                  />
                }

                {innersubmenuindex === 0 && <ul className='sub-menu pl-3 w-full'>
                  <li className='list-none relative flex items-center justify-center border-b py-2 '>
                    <Link to="/apparel" className='link w-full !text-left pl-9 !justify-start  transition text-[14px]'>
                      Smart Tablet
                    </Link>

                  </li>
                  <li className='list-none relative flex items-center justify-center border-b py-2 '>
                    <Link to="/apparel" className='link w-full !text-left pl-9 !justify-start  transition text-[14px]'>
                      Crepe T-shirt
                    </Link>

                  </li>
                  <li className='list-none relative flex items-center justify-center border-b py-2 '>
                    <Link to="/apparel" className='link w-full !text-left pl-9 !justify-start  transition text-[14px]'>
                      Leather Watch
                    </Link>

                  </li>
                  <li className='list-none relative flex items-center justify-center border-b py-2 '>
                    <Link to="/apparel" className='link w-full !text-left pl-9 !justify-start  transition text-[14px]'>
                      Rolling Diamond
                    </Link>

                  </li>
                  <li className='list-none relative flex items-center justify-center border-b py-2 '>
                    <Link to="/apparel" className='link w-full !text-left pl-9 !justify-start  transition text-[14px]'>
                      Trendy Shirts
                    </Link>

                  </li>
                </ul>}


              </li>
            </ul>}


          </li>


          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Jewellary
            </Link>
          </li>

          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Watches
            </Link>
          </li>

          <li className="list-none flex items-center justify-center border-b py-1 relative flex-col">
            <Link to="/fashion" className='link w-full !text-left  !justify-start !px-3 transition'>
              <Button className='w-full !text-left font-[600] text-[14px] !justify-start !px-3 !text-[rgba(0,0,0,0.8)]'>
                Outwear
              </Button>
            </Link>

            {
              submenuindex === 1
                ? <CiSquareMinus
                  className="absolute top-[16px] right-[15px] cursor-pointer"
                  size={18}
                  onClick={() => opensubmenu(1)}
                />
                : <CiSquarePlus
                  className="absolute top-[16px] right-[15px] cursor-pointer"
                  size={18}
                  onClick={() => opensubmenu(1)}
                />
            }

            {submenuindex === 1 && <ul className='sub-menu pl-3 w-full'>
              <li className='list-none relative flex items-center justify-center border-b py-2 '>
                <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
                  Mens Outwear
                </Link>
              </li>
              <li className='list-none relative flex items-center justify-center border-b py-2 '>
                <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
                  WoMens Outwear
                </Link>
              </li>
            </ul>}


          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Cosmetics
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Accessories
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Electronics
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Furniture
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              SunGlasses
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Rolling Diamond
            </Link>
          </li>

          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Xbox Controller
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Leather Watch
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Smart Tablet
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Purse
            </Link>
          </li>
          <li className='list-none relative flex items-center justify-center border-b py-2 '>
            <Link to="/apparel" className='link w-full !text-left pl-6 !justify-start  transition text-[14px]'>
              Others
            </Link>
          </li>

        </ul>
      </div>

    </Box>
  );

  return (
    <div>
      <Button onClick={toggleDrawer(true)} className='gap-2 w-full' sx={{ color: "black", }}> <RiMenu2Line className="text-[22px] font-[700]" />
        Show By categories <IoIosArrowDown className="text-[22px] font-[700] ml-auto" />
      </Button>

      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
}
