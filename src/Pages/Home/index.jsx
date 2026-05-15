import HomeSlider from "../../components/HomeSlider";
import { LiaShippingFastSolid } from "react-icons/lia";
import AddsBannerSlider from "../../components/AddsBannerSlider/index.jsx";
import HomeCatSlider from "../../components/HomeCatSlider/index.jsx";
import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ProductSlider from "../../components/ProductSlider/index.jsx";

import BlogItems from "../../components/BlogItems/index.jsx";
import BannerBox from "../../components/BannerBox/index.jsx";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import HomeSlider2 from "../../components/HomeSlider2/index.jsx";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';







function Home() {
  const blogData = [
  {
    image: "./BlogItems/blogitem1.jpg",
    title: "Building a Greener Future: Exploring sustainable living through cutting-edge prefabricated homes",
    description:
      "Give2 lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garrulous perception do.",
    link: "/blog/1",
  },
  {
    image: "./BlogItems/blogitem2.jpg",
    title: "Explore sustainable living through cutting-edge prefabricated homes",
    description:
      "Give lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garrulous perception do.",
    link: "/blog/2",
  },
  {
    image: "./BlogItems/blogitem3.jpg",
    title: "This prefabric passive house is highly sustainable",
    description:
      "Give2 lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garrulous perception do.",
    link: "/blog/3",
  },
  {
    image: "./BlogItems/blogitem4.png",
    title: "This prefabric passive house is memorable highly sustainable",
    description:
      "Give2 lady of they such they sure it. Me contained explained my education. Vulgar as hearts by garrulous perception do.",
    link: "/blog/4",
  },
];

  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div>
      <HomeSlider />

      <section className="px-5 py-6 bg-white">
  <div className="container mx-auto grid grid-cols-12 gap-6">

    {/* LEFT – SLIDER (75%) */}
    <div className="col-span-9">
      <HomeSlider2 />
    </div>

    {/* RIGHT – ADS (25%) */}
    <div className="col-span-3 flex flex-col gap-10">
<div> 
  <BannerBox info={"left"} />
</div>

     <div>
  <BannerBox info={"right"}/>
</div>

    </div>
  </div>
</section>

      <HomeCatSlider />

      <section className="bg-white py-8">
        <div className="w-full px-6">
          <div className="flex items-center justify-between">
            <div className="left-sec">
              <h2 className="font-[600] text-[20px]">Popular Products</h2>
              <p className="font-[350] text-[14px]">
                Do not miss the current offers until the end of March.
              </p>
            </div>
            <div className="rightSec flex-1 flex justify-end">

              <Box
                sx={{
                  flexGrow: 1,
                  maxWidth: { xs: 400, sm: 700 },
                  bgcolor: "background.paper",
                }}
              >
                <Tabs
                  value={value}
                  onChange={handleChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  sx={{
                    "& .MuiTab-root": {
                      textTransform: "capitalize",
                      fontSize: "14px",
                      fontWeight: 450,
                      color: "#444",
                    },
                    "& .MuiTab-root.Mui-selected": {
                      color: "#ff5252", // MUI blue (same as 2nd image)
                    },
                    "& .MuiTabs-indicator": {
                      backgroundColor: "#ff5252", // blue underline
                      height: "3px",
                    },
                  }}
                >
                  <Tab label="Fashion" />
                  <Tab label="Electronics" />
                  <Tab label="Bags" />
                  <Tab label="Footwear" />
                  <Tab label="Groceries" />
                  <Tab label="Beauty" />
                  <Tab label="Wellness" />
                  <Tab label="Jewelry" />
                </Tabs>


              </Box>
            </div>

          </div>
          <ProductSlider items={10} />
        </div>
      </section>

      <section className="p-3 mt-5 bg-white h-[355px]">
        <div className="container">
          <div className="freeshiping rounded-xl py-5 w-full pl-10 pr-10 mt-5 border h-[80px] border-[#ff5252] flex items-center justify-between gap-4">
            <div className="col1 flex items-center gap-4 pr-20 border-r border-[#ff5252]">
              <LiaShippingFastSolid className="w-[55px] h-[55px]" />
              <span className="font-[600] text-[16px]">FREE SHIPPING</span>
            </div>

            <div className="col2 flex items-center gap-4">
              <p className="text-[15px] font-[400]">
                Free Delivery Now On Your First Order and over $200
              </p>
            </div>

            <div className="col2 h-[54px] flex items-center gap-4 pl-20 border-l border-[#ff5252]">
              <p className="text-[22px] font-[700]">
                <b>- Only $200*</b>
              </p>
            </div>
          </div>

          <AddsBannerSlider items={4} />

        </div>
      </section>

      <section className="py-3 pt-0 bg-white">
        <div className="container">
          <h2 className="font-[600] text-[20px]">Latest Products</h2>
          <ProductSlider items={10} />
          <AddsBannerSlider items={3} />
        </div>
      </section>


      <section className="py-3 pt-0 bg-white">
        <div className="container">
          <h2 className="font-[600] text-[20px]">Featured Products</h2>
          <ProductSlider items={10} />
          <AddsBannerSlider items={3} />

        </div>
      </section>

     <section className="px-5  py-10 bg-white blog-section ">
  <div className="container mx-auto">
    <h2 className="font-[600] text-[20px] mb-4">From The Blog</h2>

    <div className="
      grid 
      grid-cols-1 
      sm:grid-cols-2 
      lg:grid-cols-4 
      gap-6
    ">
      {blogData.map((blog, index) => (
        <BlogItems
          key={index}
          image={blog.image}
          title={blog.title}
          description={blog.description}
          link={blog.link}
        />
      ))}
    </div>
  </div>
</section>
    </div>
  );
}

export default Home;
