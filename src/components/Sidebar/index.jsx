import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Collapse } from 'react-collapse';
import './Styles.css';
import Button from "@mui/material/Button";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import Rating from "@mui/material/Rating";

import { useState } from "react";

function Sidebar() {
  const [isCategoryFilterOpen, setIsCategoryFilterOpen] = useState(true);
  const [isAvailabilityFilterOpen, setIsAvailabilityFilterOpen] = useState(true);
  const [isSizeFilterOpen, setIsSizeFilterOpen] = useState(true);
  const [isPriceFilterOpen, setIsPriceFilterOpen] = useState(true);
  const [isRatingFilterOpen, setIsRatingFilterOpen] = useState(true);
  return (

    <aside className="sidebar py-5">
      <div className="box">
        <h3 className="text-[16px] font-[600] mb-3 flex items-center ">
          Shop By Categories {isCategoryFilterOpen ? <Button className="!ml-auto !mr-2 !w-[40px] !h-[40px] !min-w-[40px] !rounded-full" size="medium" onClick={() => setIsCategoryFilterOpen(!isCategoryFilterOpen)}><IoIosArrowDown style={{ fontSize: "22px", color: "#ff5252" }} />
          </Button> : <Button className="!ml-auto !mr-2 !w-[40px] !h-[40px] !min-w-[40px] !rounded-full" size="medium" onClick={() => setIsCategoryFilterOpen(!isCategoryFilterOpen)}><IoIosArrowUp style={{ fontSize: "22px", color: "#ff5252" }} />
          </Button>}


        </h3>
        <Collapse isOpened={isCategoryFilterOpen}>
          <div className="scroll px-3 relative left-[-10px]">
            {[
              "Fashion",
              "Electronics",
              "Bags",
              "Footwear",
              "Groceries",
              "Beauty",
              "Wellness",
              "Jewellery",
            ].map((item, i) => (
              <FormControlLabel
                key={i}

                control={
                  <Checkbox
                    size="small"
                    sx={{
                      color: "#ff5252",
                      "&.Mui-checked": { color: "#ff5252" },
                    }}
                  />
                }
                label={item}
                className="w-full" />
            ))}
          </div>
        </Collapse>

      </div>


      <div className="box">
        <h3 className="text-[16px] font-[600] mb-3 flex items-center ">
          Availability {isAvailabilityFilterOpen ? <Button className="!ml-auto !mr-2 !w-[40px] !h-[40px] !min-w-[40px] !rounded-full" size="medium" onClick={() => setIsAvailabilityFilterOpen(!isAvailabilityFilterOpen)}><IoIosArrowDown style={{ fontSize: "22px", color: "#ff5252" }} />
          </Button> : <Button className="!ml-auto !mr-2 !w-[40px] !h-[40px] !min-w-[40px] !rounded-full" size="medium" onClick={() => setIsAvailabilityFilterOpen(!isAvailabilityFilterOpen)}><IoIosArrowUp style={{ fontSize: "22px", color: "#ff5252" }} />
          </Button>}


        </h3>
        <Collapse isOpened={isAvailabilityFilterOpen}>
          <div className="scroll px-3 relative left-[-10px]">
            {[
              "Available  (17)",
              "Out of Stock   (1)",
              "In Stock   (10)",
            ].map((item, i) => (
              <FormControlLabel
                key={i}

                control={
                  <Checkbox
                    size="small"
                    sx={{
                      color: "#ff5252",
                      "&.Mui-checked": { color: "#ff5252" },
                    }}
                  />
                }
                label={item}
                className="w-full" />
            ))}
          </div>
        </Collapse>

      </div>

      <div className="box">
        <h3 className="text-[16px] font-[600] mb-3 flex items-center ">
          Size {isSizeFilterOpen ? <Button className="!ml-auto !mr-2 !w-[40px] !h-[40px] !min-w-[40px] !rounded-full" size="medium" onClick={() => setIsSizeFilterOpen(!isSizeFilterOpen)}><IoIosArrowDown style={{ fontSize: "22px", color: "#ff5252" }} />
          </Button> : <Button className="!ml-auto !mr-2 !w-[40px] !h-[40px] !min-w-[40px] !rounded-full" size="medium" onClick={() => setIsSizeFilterOpen(!isSizeFilterOpen)}><IoIosArrowUp style={{ fontSize: "22px", color: "#ff5252" }} />
          </Button>}


        </h3>
        <Collapse isOpened={isSizeFilterOpen}>
          <div className="scroll px-3 relative left-[-10px]">
            {[
              "Small",
              "Medium",
              "Large",
              "Extra Large",
              "XXL",
            ].map((item, i) => (
              <FormControlLabel
                key={i}

                control={
                  <Checkbox
                    size="small"
                    sx={{
                      color: "#ff5252",
                      "&.Mui-checked": { color: "#ff5252" },
                    }}
                  />
                }
                label={item}
                className="w-full" />
            ))}
          </div>
        </Collapse>

      </div>

      <div className="box mt-4  pt-2 ">
        <h3 className="text-[16px] font-[600] mb-3 flex items-center ">
          Price </h3>

        <RangeSlider />
        <div className="flex pt-4 pb-2 priceRange">
          <span className="text-[13px]">From: <strong className="dark:text-black">Rs. {100}</strong></span>
          <span className="ml-auto text-[13px]">To: <strong className="dark:text-black">Rs. {1000}</strong></span>
        </div>



      </div>

      <div className="box mt-4 pt-2 ">
        <h3 className="text-[16px] font-[600] mb-3 flex items-center ">
          Filter By Rating


        </h3>
<div className="w-full">
  <Rating className="cursor-pointer" size="medium" defaultValue={5} />
</div>
<div className="w-full">
  <Rating className="cursor-pointer" size="medium" defaultValue={4}  />
</div>
<div className="w-full">
  <Rating className="cursor-pointer" size="medium" defaultValue={3}/>
</div>
<div className="w-full">
  <Rating className="cursor-pointer" size="medium" defaultValue={2} />
</div>
<div className="w-full">
  <Rating className="cursor-pointer" size="medium" defaultValue={1}  />
</div>
        



      </div>

    </aside>

  );
}

export default Sidebar;
