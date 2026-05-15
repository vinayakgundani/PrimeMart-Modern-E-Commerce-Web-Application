import * as React from "react";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { IoIosArrowForward } from "react-icons/io";

function Menudesign() {
  const [fashionAnchor, setFashionAnchor] = React.useState(null);
  const [menAnchor, setMenAnchor] = React.useState(null);

  const fashionOpen = Boolean(fashionAnchor);
  const menOpen = Boolean(menAnchor);

  return (
    <nav>
      <ul className="flex items-center gap-7 py-2 font-[500] text-[14px]">

        <li>
          <Link to="/home" className="link transition">Home</Link>
        </li>

        <li>
          <Button
            onMouseEnter={(e) => setFashionAnchor(e.currentTarget)}
            sx={{
              color: "black",
              fontSize: "14px",
              fontWeight: 500,
              textTransform: "none",
              padding: 0,
              minWidth: "auto",
            }}
          >
            Fashion
          </Button>
        </li>

        <li><Link className="link" to="/Footwear">Footwear</Link></li>
        <li><Link className="link" to="/Bags">Bags</Link></li>
        <li><Link className="link" to="/Groceries">Groceries</Link></li>
        <li><Link className="link" to="/Beauty">Beauty</Link></li>
        <li><Link className="link" to="/Wellness">Wellness</Link></li>
        <li><Link className="link" to="/Jewellery">Jewellery</Link></li>

      </ul>

      {/* MAIN MENU */}
      <Menu
        anchorEl={fashionAnchor}
        open={fashionOpen}
        onClose={() => setFashionAnchor(null)}
        disableAutoFocusItem
        PaperProps={{
          sx: {
            width: 200,
            mt: 1.5,
            borderRadius: 0,
            boxShadow: "0px 8px 24px rgba(0,0,0,0.15)",
          },
        }}
      >
        <MenuItem
          onMouseEnter={(e) => setMenAnchor(e.currentTarget)}
          sx={{ display: "flex", justifyContent: "space-between" }}
        >
          Men <IoIosArrowForward size={14} />
        </MenuItem>

        <MenuItem component={Link} className="link" to="/fashion/women">Women</MenuItem>
        <MenuItem component={Link} className="link" to="/fashion/girls">Girls</MenuItem>
        <MenuItem component={Link} className="link" to="/fashion/boys">Boys</MenuItem>
        <MenuItem component={Link} className="link" to="/fashion/kids">Kids</MenuItem>
      </Menu>

      {/* MEN SUBMENU */}
      <Menu
        anchorEl={menAnchor}
        open={menOpen}
        onClose={() => setMenAnchor(null)}
        disableAutoFocusItem
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        PaperProps={{
          sx: {
            width: 200,
            borderRadius: 0,
            boxShadow: "0px 8px 24px rgba(0,0,0,0.15)",
          },
        }}
        MenuListProps={{
          onMouseLeave: () => setMenAnchor(null),
        }}
      >
        <MenuItem className="link" component={Link} to="/fashion/men/tshirts">T-Shirts</MenuItem>
        <MenuItem className="link" component={Link} to="/fashion/men/shirts">Shirts</MenuItem>
        <MenuItem className="link" component={Link} to="/fashion/men/jeans">Jeans</MenuItem>
        <MenuItem className="link" component={Link} to="/fashion/men/shoes">Shoes</MenuItem>
        <MenuItem className="link" component={Link} to="/fashion/men/accessories">Accessories</MenuItem>
      </Menu>

    </nav>
  );
}

export default Menudesign;
