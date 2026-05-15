import React from "react";
import { Link } from "react-router-dom";
import Search from "../Search";
import { IoIosGitCompare } from "react-icons/io";
import Tooltip from "@mui/material/Tooltip";
import { FaRegHeart } from "react-icons/fa6";
import IconButton from "@mui/material/IconButton";
import { MdOutlineShoppingCart } from "react-icons/md";
import { styled } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import { Mycontext } from "../../App";
import { FaRegUser } from "react-icons/fa";
import Button from "@mui/material/Button";
import Navigation from "./Navigation/index";

import ListItemIcon from "@mui/material/ListItemIcon";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

const StyledBadge = styled(Badge)(({ theme }) => ({
    "& .MuiBadge-badge": {
        right: -3,
        top: 4,
        border: `2px solid ${theme.palette.background.paper}`,
        padding: "0 4px",
        fontSize: "11px",
        minWidth: "16px",
        height: "17px",
        lineHeight: "17px",
    },
}));

const Header = () => {
    const context = React.useContext(Mycontext);

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <header className="bg-white">
            {/* Top strip */}
            <div className="top-strip py-2 border-t-[1px] border-b-[1px] border-gray-300">
                <div className="container">
                    <div className="flex items-center justify-between">
                        <div className="col1 w-[50%]">
                            <p className="text-[12px] font-[500]">
                                Get Upto 50% off new season styles, limited time only.
                            </p>
                        </div>

                        <ul className="flex items-center gap-3">
                            <li>
                                <Link
                                    to="/supportpage"
                                    className="text-[12px] link font-[500] transition"
                                >
                                    Support
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/supportpage"
                                    className="text-[12px] link font-[500] transition"
                                >
                                    Order Tracking
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="header py-3 border-t-[1px] border-b-[1px] border-gray-300">
                <div className="container flex items-center justify-between gap-3">

                    {/* Logo */}
                    <div className="col1 w-[25%]">
                        <Link to={"/"}>
                            <img
                                className="w-[200px] h-[50px]"
                                src="./public/logo.png"
                                alt=""
                            />
                        </Link>
                    </div>

                    {/* Search */}
                    <div className="col2 w-[45%]">
                        <Search />
                    </div>

                    {/* Right section */}
                    <div className="col3 w-[30%] flex items-center py-2">
                        <ul className="flex items-center gap-1 justify-end w-full">

                            {/* USER ACCOUNT */}
                            {context.Isloggedin ? (
                                <>
                                    <Button
                                        onClick={handleClick}
                                        className="!text-[#000] myAccountWrap flex items-center gap-3 cursor-pointer !normal-case"
                                    >
                                        <div className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full bg-[#f1f1f1] flex items-center justify-center">
                                            <FaRegUser className="text-[16px] text-[rgba(0,0,0,0.7)]" />
                                        </div>

                                        <div className="info flex flex-col max-w-[160px] leading-tight items-start text-left">
                                            <span className="text-[13px] text-[rgba(0,0,0,0.9)] font-[500] truncate w-full">
                                                Vinayak Gundani
                                            </span>

                                            <span className="text-[12px] text-[rgba(0,0,0,0.6)] truncate w-full">
                                                vinayakgundani18@gmail.com
                                            </span>
                                        </div>
                                    </Button>

                                    {/* Dropdown */}
                                    <Menu
                                        anchorEl={anchorEl}
                                        open={open}
                                        onClose={handleClose}
                                        PaperProps={{
                                            elevation: 3,
                                            sx: {
                                                mt: 1.5,
                                                borderRadius: "8px",
                                                minWidth: 190
                                            }
                                        }}
                                    >

                                        <Link to="/My-Account/Profile">
                                            <MenuItem onClick={handleClose} className="flex gap-2 !py-2">

                                                <ListItemIcon>
                                                    <FaRegUser size={18} />
                                                </ListItemIcon>

                                                My Account

                                            </MenuItem>
                                        </Link>

                                        <Link to="/My-Account/orders">
                                            <MenuItem onClick={handleClose} className="flex gap-2 !py-2">
                                                <ListItemIcon>
                                                    <Inventory2OutlinedIcon fontSize="small" />
                                                </ListItemIcon>
                                                Orders
                                            </MenuItem>
                                        </Link>

                                        <Link to="/My-Account/list">
                                            <MenuItem onClick={handleClose} className="flex gap-2 !py-2">
                                                <ListItemIcon>
                                                    <FavoriteBorderOutlinedIcon fontSize="small" />
                                                </ListItemIcon>
                                                My List
                                            </MenuItem>
                                        </Link>


                                            <MenuItem onClick={handleClose} className="flex gap-2 !py-2">
                                                <ListItemIcon>
                                                    <LogoutOutlinedIcon fontSize="small" />
                                                </ListItemIcon>
                                                Logout
                                            </MenuItem>

                                    </Menu>
                                </>
                            ) : (
                                <>
                                    <li className="list-none">
                                        <Link
                                            to="/signin"
                                            className="link text-[14px] transition font-[500]"
                                        >
                                            SignIn
                                        </Link>
                                    </li>

                                    /

                                    <li className="list-none">
                                        <Link
                                            to="/signup"
                                            className="link text-[14px] transition font-[500]"
                                        >
                                            Register
                                        </Link>
                                    </li>
                                </>
                            )}

                            <span className="font-[100] text-[25px]">|</span>

                            {/* Compare */}
                            <li className="list-none">
                                <Tooltip title="Compare Products">
                                    <IconButton>
                                        <StyledBadge badgeContent={4} color="secondary">
                                            <IoIosGitCompare size={21} />
                                        </StyledBadge>
                                    </IconButton>
                                </Tooltip>
                            </li>

                            {/* Cart */}
                            <li className="list-none">
                                <Tooltip title="Cart">
                                    <IconButton onClick={context.toggleCartDrawer(true)}>
                                        <StyledBadge badgeContent={4} color="secondary">
                                            <MdOutlineShoppingCart size={21} />
                                        </StyledBadge>
                                    </IconButton>
                                </Tooltip>
                            </li>

                            {/* Wishlist */}
                            <li className="list-none">
                                <Tooltip title="Wish List">
                                    <IconButton>
                                        <StyledBadge badgeContent={4} color="secondary">
                                            <FaRegHeart size={21} />
                                        </StyledBadge>
                                    </IconButton>
                                </Tooltip>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <Navigation />
        </header>
    );
};

export default Header;