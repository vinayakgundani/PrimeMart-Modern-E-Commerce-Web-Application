import { Link } from "react-router-dom";

function BannerBox({ info }) {
  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden">
      {/* IMAGE */}
      <img
        src={
          info === "left"
            ? "./AddSliders/addslider_2.png"
            : "./AddSliders/addslider_1.png"
        }
        alt=""
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />

      {/* CONTENT */}
      {info === "left" ? (
        <div className="absolute top-6 left-6 z-10 text-left">
          <h3 className="text-[20px] font-bold">
            Samsung Gear <br /> VR Camera
          </h3>

          <span className="text-[18px] font-[900] text-[#ff5252]">
            $129.00
          </span>
          <br />

          <Link
            to="/keyword"
            className="adds-cta mt-4 inline-block bg-red-500 !text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
          >
            SHOP NOW
          </Link>
        </div>
      ) : (
        <div className="absolute top-6 right-6 z-10 text-right">
          <h3 className="text-[20px] font-bold">
            Apple iPhone <br /> 14 Pro Max
          </h3>

          <span className="text-[18px] font-[900] text-[#ff5252]">
            $999.00
          </span>
          <br />

          <Link
            to="/keyword"
            className="adds-cta mt-4 inline-block bg-red-500 !text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
          >
            SHOP NOW
          </Link>
        </div>
      )}
    </div>
  );
}

export default BannerBox;
