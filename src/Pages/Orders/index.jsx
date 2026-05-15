import React, { useState } from "react";
import Status_Badge from "../../Components/Status_Badge/index.jsx";



import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Collapse,
  IconButton
} from "@mui/material";
import { Link } from "react-router-dom";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const ordersData = [
  {
    orderId: "67514d9914da0b78a342b261",
    paymentId: "pay_PTP0qEXFhrtpy8",
    name: "Rinku Verma",
    phone: "09643990046",
    address: "H No 222 Street No MohallaMaujpur Delhi",
    pincode: "110053",
    totalAmount: "3800",
    email: "rinkuv.planet@gmail.com",
    userId: "66e120733d4b2dc4a19335ab",
    status: "pending",
    date: "2024-12-04"
  },
  {
    orderId: "67514d9914da0b78a342b261",
    paymentId: "pay_PTP0qEXFhrtpy8",
    name: "vinayak",
    phone: "09643990046",
    address: "H No 222 Street No MohallaMaujpur Delhi",
    pincode: "110053",
    totalAmount: "3800",
    email: "rinkuv.planet@gmail.com",
    userId: "66e120733d4b2dc4a19335ab",
    status: "confirmed",
    date: "2024-12-04"
  }
];

function Orders() {

  const [openRow, setOpenRow] = useState(null);

  const handleToggle = (index) => {
    setOpenRow(openRow === index ? null : index);
  };

  return (
    <div className="w-full">

      <div className="pb-3 bg-white p-5 shadow-md">
        <h2 className="text-[18px] font-[600]">My Orders</h2>
        <p className="text-[13px] text-gray-600">
          There are <span className="font-bold text-red-500">2</span> items you have ordered so far.
        </p>
      </div>

      <TableContainer component={Paper} className="orderScroll p-4">

        <Table sx={{ minWidth: 1400 }}>

          <TableHead className="bg-gray-200 w-[100%]">
            <TableRow>
              <TableCell width={50}></TableCell>
              <TableCell>ORDER ID</TableCell>
              <TableCell>PAYMENT ID</TableCell>
              <TableCell>NAME</TableCell>
              <TableCell>PHONE NUMBER</TableCell>
              <TableCell>ADDRESS</TableCell>
              <TableCell>PINCODE</TableCell>
              <TableCell>TOTAL AMOUNT</TableCell>
              <TableCell>EMAIL</TableCell>
              <TableCell>USER ID</TableCell>
              <TableCell>ORDER STATUS</TableCell>
              <TableCell>DATE</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {ordersData.map((order, index) => (
              <React.Fragment key={index}>

                {/* Main Row */}
                <TableRow>
                  <TableCell>
                    <IconButton size="small" onClick={() => handleToggle(index)}>
                      {openRow === index ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                  </TableCell>

                  <TableCell>
                    <Link to={`/order/${order.orderId}`} className="link">
                      {order.orderId}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Link to={`/payment/${order.paymentId}`} className="link">
                      {order.paymentId}
                    </Link>
                  </TableCell>
                  <TableCell>{order.name}</TableCell>
                  <TableCell>{order.phone}</TableCell>
                  <TableCell>{order.address}</TableCell>
                  <TableCell>{order.pincode}</TableCell>
                  <TableCell>{order.totalAmount}</TableCell>
                  <TableCell>{order.email}</TableCell>
                  <TableCell>
                    <Link to={`/user/${order.userId}`} className="link">
                      {order.userId}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Status_Badge status={order.status} />
                  </TableCell>
                  <TableCell>{order.date}</TableCell>
                </TableRow>

                {/* Dropdown Row */}
                <TableRow>
                  <TableCell colSpan={9} style={{ padding: 0, }}>
                    <Collapse in={openRow === index} timeout="auto" unmountOnExit>

                      <div className="p-4 bg-gray-50">

                        <Table>
                          <TableHead className="bg-gray-100">
                            <TableRow>
                              <TableCell>PRODUCT ID</TableCell>
                              <TableCell>PRODUCT TITLE</TableCell>
                              <TableCell>IMAGE</TableCell>
                              <TableCell>QUANTITY</TableCell>
                              <TableCell>PRICE</TableCell>
                              <TableCell>SUB TOTAL</TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            <TableRow>
                              <TableCell>
                                <Link to={`/product/67514d9914da0b78a342b261`} className="link">
                                  67514d9914da0b78a342b261
                                </Link>
                              </TableCell>
                              <TableCell>A-Line Kurti With Sharara</TableCell>
                              <TableCell>
                                <img
                                  src="/Products/product2.jpg"
                                  className="w-10 h-10 object-cover"
                                />
                              </TableCell>
                              <TableCell>2</TableCell>
                              <TableCell>1300</TableCell>
                              <TableCell>2600</TableCell>
                            </TableRow>
                          </TableBody>

                        </Table>

                      </div>

                    </Collapse>
                  </TableCell>
                </TableRow>

              </React.Fragment>
            ))}
          </TableBody>

        </Table>

      </TableContainer>

    </div>
  );
}

export default Orders;