import React from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function AccountSidebar() {

  return (
    <div className="col2 w-[80%]">

      <div className="card bg-white p-5 shadow-md rounded-md">

        <h2 className="pb-3 font-[600] text-[18px]">
          My Profile
        </h2>

        <hr />

        <form className="mt-5">

          <div className="flex items-center gap-5 mb-4">

            <div className="w-[50%]">
              <TextField
                label="Full Name"
                variant="outlined"
                size="small"
                className="w-full"
              />
            </div>

            <div className="w-[50%]">
              <TextField
                label="Email"
                variant="outlined"
                size="small"
                className="w-full"
              />
            </div>

          </div>

          <div className="w-[50%] mb-4">
            <TextField
              label="Phone Number"
              variant="outlined"
              size="small"
              className="w-full"
            />
          </div>

          <div className="flex items-center gap-4">

            <Button className="btn-org btn-lg w-[100px]">
              Save
            </Button>

            <Button className="btn-org btn-lg w-[100px]">
              Cancel
            </Button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AccountSidebar;