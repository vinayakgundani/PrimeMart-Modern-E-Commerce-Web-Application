import Sidebar from "../../components/Sidebar/index.jsx";
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import ProductItem from "../../components/ProductItem/index.jsx";
import Button from "@mui/material/Button";
import { IoGridSharp } from "react-icons/io5";
import { LuMenu } from "react-icons/lu";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import ProductSlider from "../../components/ProductSlider/index.jsx";

import ProductItemList from "../../components/ProductItemListView/index.jsx"
function ProductListing() {
  const [ItemView, setItemview] = React.useState('grid');


  const Products = [{
    img2: "product1.jpg",
    img: "product1b.jpg",
    brand: "svin",
    title: "Men Alias-N Regular Fit Shirt",

    oldPrice: 3000,
    newPrice: 2700,
  },
  {
    img2: "product2.jpg",
    img: "product2b.jpg",
    brand: "Sangria",
    title: "A-Line Kurti With Sharara & Dupatta",

    oldPrice: 1450,
    newPrice: 1300,
  }, {
    img2: "product3.jpg",
    img: "product3b.webp",
    brand: "House of Chikankari",
    title: "Chikankari Woven Kurta",

    oldPrice: 1350,
    newPrice: 1200,
  }, {
    img2: "product4.jpg",
    img: "product4b.webp",
    brand: "RARE RABBIT",
    title: "Men Layerr Regular Fit Spread Collar Cotton Shirt",

    oldPrice: 1200,
    newPrice: 950,
  }, {
    img2: "product5.webp",
    img: "product5b.webp",
    brand: "EYEBOGLER",
    title: "EYEBOGLER Polo Tshirts for Men | ",

    oldPrice: 995,
    newPrice: 785,
  }, {
    img2: "product6.webp",
    img: "product6b.webp",
    brand: "EYEBOGLER",
    title: "EYEBOGLER Teal Tshirts",

    oldPrice: 950,
    newPrice: 650,
  }, {
    img2: "product7.jpg",
    img: "product7b.webp",
    brand: "GESPO",
    title: "GESPO Peach Solid Mandarin Collar Half Sleeve Casual T-Shirt",

    oldPrice: 2000,
    newPrice: 1500,
  }, {
    img2: "product8.webp",
    img: "product8b.webp",
    brand: "Deel band",
    title: "Deel Band Women Rayon Embroidered Kurta Pant Dupatta Set",

    oldPrice: 1800,
    newPrice: 1000,
  }, {
    img2: "product9.webp",
    img: "product9b.webp",
    brand: "BUSHIRT",
    title: "Men Shirt",

    oldPrice: 1200,
    newPrice: 950,
  }, {
    img2: "product10.jpg",
    img: "product10b.jpg",
    brand: "Ishin",
    title: "Women Red Round Neck Kurta Pant Set With Dupatta",

    oldPrice: 800,
    newPrice: 550,
  }, {
    img2: "product11.jpg",
    img: "product11b.webp",
    brand: "Glowworld",
    title: "Glowworld Women Blue Printed Cotton Kurta",

    oldPrice: 480,
    newPrice: 100,
  }, {
    img2: "product12.jpg",
    img: "product12b.webp",
    brand: "SIRIL",
    title: "Siril Georgette Brown Color Saree with Blouse piece",

    oldPrice: 490,
    newPrice: 460,
  }, {
    img2: "product13.webp",
    img: "product13b.webp",
    brand: "Trilok Fabrics",
    title: "Buy New Trend Women Black Cotton Blend Top ",

    oldPrice: 2200,
    newPrice: 1500,
  }, {
    img2: "product14.webp",
    img: "product14b.webp",
    brand: "V-Mart",
    title: "Glito Black Solid Dry-Fit Regular Fit Sports Wear Jacket/Upper For Men",

    oldPrice: 490,
    newPrice: 460,
  }, {
    img2: "product15.jpg",
    img: "product15b.jpg",
    brand: "V-Mart",
    title: "Black solid casual shirt",

    oldPrice: 495,
    newPrice: 395,
  }, {
    img2: "product16.jpg",
    img: "product16b.webp",
    brand: "VNEED",
    title: "VNEED Women Embroidered Rayon Kurta Pant Set | Kurta set for Women | Ethnic Kurta Set for Women (set of 1) (5XL)",

    oldPrice: 490,
    newPrice: 450,
  }, {
    img2: "product17.webp",
    img: "product17b.webp",
    brand: "SIRIL",
    title: "Sheetal prostitute Pink Color Saree with Blouse piece",

    oldPrice: 650,
    newPrice: 500,
  }, {
    img2: "product18.jpg",
    img: "product18b.webp",
    brand: "Altecia",
    title: "Altecia Tie and Dye Jogger with Baggy Trouser with t-shirt",

    oldPrice: 3000,
    newPrice: 450,
  }, {
    img2: "product19.webp",
    img: "product19b.webp",
    brand: "Tazo",
    title: "Siril Poly Silk White & Beige Color Saree With Blouse Piece",

    oldPrice: 2000,
    newPrice: 1500,
  }, {
    img2: "product20.webp",
    img: "product20b.webp",
    brand: "CLOSWIF",
    title: "Siril Poly Silk White & Beige Color Saree With Blouse Piece ",

    oldPrice: 500,
    newPrice: 450,
  }, {
    img2: "product21.jpg",
    img: "product21b.jpg",
    brand: "Altecia",
    title: "Cotton Co Ord Set-Tie & Dye Tracksuit with Insert Pockets-Women Tie & Dye 2-Piece Co-Ord Set-1PAIR (Size-XL)",

    oldPrice: 780,
    newPrice: 650,
  },];

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };


  return (
    <section className="py-5">
      <div className="container">

        <Breadcrumbs aria-label="breadcrumb">
          <Link className="link" underline="none" color="inherit" href="/">
            Home
          </Link>
          <Link
            className="link"
            underline="none"
            color="inherit"
            href="/material-ui/getting-started/installation/"
          >
            Fashion
          </Link>

        </Breadcrumbs>

      </div>
      <div className="bg-white p-2 mt-4">
        <div className="flex gap-3">

          <div className="sidebarWrapper w-[20%] bg-white h-full ml-9 sticky top-[10px] self-start">
            <Sidebar />
          </div>
          <Stack spacing={2} className=" w-[80%] ">

            <div className="rightContent py-4">
              <div className="bg-[#f1f1f1] p-2 w-full mb-4 rounded-md flex items-center ">
                <div className="col1 flex items-center gap-1 itemviewaction">
                  <Button onClick={() => setItemview('list')}
                    className={`!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-black ${ItemView === "list" && "active"
                      }`}><LuMenu size={26} className="opacity-70 hover:opacity-100 transition-all duration-200" /></Button>
                  <Button onClick={() => setItemview('grid')}
                    className={`!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !text-black ${ItemView === "grid" && "active"
                      }`}><IoGridSharp size={22} className="opacity-70 hover:opacity-100 transition-all duration-200" /></Button>
                  <span className="text-[rgba(0,0,0,0.7)] text-[14px] font-[500] pl-3" >There Are 27 Products. </span>
                </div>
                <div className="col2 ml-auto flex items-center justify-end gap-3 mr-4">
                  <span className="text-[rgba(0,0,0,0.7)] text-[14px] font-[500] pl-3" >Sort By : </span>


                  <Button
                    id="basic-button"
                    aria-controls={open ? 'basic-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? 'true' : undefined}
                    onClick={handleClick}
                    className="!bg-white !text-[14px] !text-black !capitalize !border !border-2 !border-[0,0,0,0]"
                  >
                    Sales, Heighest to Lowest
                  </Button>
                  <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    slotProps={{
                      list: {
                        'aria-labelledby': 'basic-button',
                      },
                    }}
                  >
                    <MenuItem onClick={handleClose} className="!text-[0,0,0,0] !capitalize !text-[13px]">Sales, Heighest to Lowest</MenuItem>
                    <MenuItem onClick={handleClose} className="!text-[0,0,0,0] !capitalize !text-[13px]">Relevance</MenuItem>
                    <MenuItem onClick={handleClose} className="!text-[0,0,0,0] !capitalize !text-[13px]">Name, A to Z</MenuItem>
                    <MenuItem onClick={handleClose} className="!text-[0,0,0,0] !capitalize !text-[13px]">Price, low to high</MenuItem>
                    <MenuItem onClick={handleClose} className="!text-[0,0,0,0] !capitalize !text-[13px]">Price, high to low</MenuItem>

                  </Menu>

                </div>
              </div>
              {ItemView === "grid" ? (
                <div className="grid grid-cols-4 gap-5">
                  {Products.map((product, index) => (
                    <ProductItem key={index} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {Products.map((product, index) => (
                    <ProductItemList key={index} product={product} />
                  ))}
                </div>
              )}


            </div>
           <div className="flex justify-center py-6">
  <Pagination
    count={10}
    size="small"
    shape="rounded"
    siblingCount={1}
    boundaryCount={1}
    sx={{
      "& .MuiPaginationItem-root": {
        fontSize: "13px",
        minWidth: "32px",
        height: "32px",
        color: "#555",
      },
      "& .Mui-selected": {
        backgroundColor: "#ff5252 !important",
        color: "#fff",
      },
      "& .MuiPaginationItem-root:hover": {
        backgroundColor: "rgba(255,82,82,0.1)",
      },
    }}
  />
</div>



          </Stack>

        </div>
      </div>

    </section>
  );
}

export default ProductListing;