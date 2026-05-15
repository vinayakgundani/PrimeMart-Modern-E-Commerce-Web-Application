import { LiaShippingFastSolid } from "react-icons/lia";
import { IoWalletOutline } from "react-icons/io5";
import { IoGiftSharp } from "react-icons/io5";
import { MdContactSupport } from "react-icons/md";
import { Link } from "react-router-dom";
import { IoChatboxOutline } from "react-icons/io5";
import { PiKeyReturn } from "react-icons/pi";
import { PiYoutubeLogoLight } from "react-icons/pi";
import { CiInstagram } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";


function Footer() {
  return (
    <footer className="footer bg-[#fafafa] mb-0 ">

      {/* TOP ICON ROW */}
      <div className="max-w-[1200px] mx-auto py-10 px-5">
        <div className="flex justify-between text-center">

          <div className="flex flex-col items-center group cursor-pointer">
            <LiaShippingFastSolid size={40} className="transition-all duration-300 group-hover:text-[#ff5252] group-hover:-translate-y-1" />
            <h3 className="text-[15px] font-[500] mt-3">Free Shipping</h3>
            <p className="text-[12px] mt-1">For all Orders Over $100</p>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <PiKeyReturn size={40} className="transition-all duration-300 group-hover:text-[#ff5252] group-hover:-translate-y-1" />
            <h3 className="text-[15px] font-[500] mt-3">30 Days Returns</h3>
            <p className="text-[12px] mt-1">For an Exchange Product</p>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <IoWalletOutline size={40} className="transition-all duration-300 group-hover:text-[#ff5252] group-hover:-translate-y-1" />
            <h3 className="text-[15px] font-[500] mt-3">Secured Payment</h3>
            <p className="text-[12px] mt-1">Payment Cards Accepted</p>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <IoGiftSharp size={40} className="transition-all duration-300 group-hover:text-[#ff5252] group-hover:-translate-y-1" />
            <h3 className="text-[15px] font-[500] mt-3">Special Gifts</h3>
            <p className="text-[12px] mt-1">Our First Product Order</p>
          </div>

          <div className="flex flex-col items-center group cursor-pointer">
            <MdContactSupport size={40} className="transition-all duration-300 group-hover:text-[#ff5252] group-hover:-translate-y-1" />
            <h3 className="text-[15px] font-[500] mt-3">Support 24/7</h3>
            <p className="text-[12px] mt-1">Contact us Anytime</p>
          </div>

        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-200"></div>

      {/* BOTTOM CONTENT */}
      <div className="max-w-[1200px] mx-auto pt-12 pb-8 px-5">
        <div className="grid grid-cols-4 gap-12">

          {/* CONTACT */}
          <div className="border-r border-gray-200 pr-8">
            <h3 className="text-[18px] font-[600] mb-4">Contact us</h3>
            <p className="text-[13px] mb-1">Classyshop - Mega Super Store</p>
            <p className="text-[13px] mb-4">507-Union Trade Centre France</p>

            <Link to="/contact" className="block text-[13px] mb-3 hover:text-[#ff5252]">
              sales@yourcompany.com
            </Link>

            <h2 className="text-[18px] font-[600] text-[#ff5252] mb-3">
              (+91) 9876-543-210
            </h2>

            <div className="flex items-center gap-2 font-[500]">
              <IoChatboxOutline size={32} className="text-[#ff5252]" />
              <span>Online Chat <br /> Get Expert Help</span>
            </div>
          </div>

          {/* PRODUCTS */}
          <div>
            <h3 className="text-[18px] font-[600] mb-4">Products</h3>
            {["Prices drop", "New products", "Best sales", "Contact us", "Sitemap", "Stores"].map(item => (
              <Link key={item} to="/contact" className="block text-[14px] mb-2 hover:text-[#ff5252]">
                {item}
              </Link>
            ))}
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-[18px] font-[600] mb-4">Our company</h3>
            {[
              "Delivery",
              "Legal Notice",
              "Terms and conditions of use",
              "About us",
              "Secure payment",
              "Login"
            ].map(item => (
              <Link key={item} to="/contact" className="block text-[14px] mb-2 hover:text-[#ff5252]">
                {item}
              </Link>
            ))}
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-[18px] font-[600] mb-4">Subscribe to newsletter</h3>
            <p className="text-[13px] mb-4">
              Subscribe to our latest newsletter to get news about special discounts.
            </p>

            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-[#ff5252]"
            />

            <button className="px-6 py-3 bg-[#ff5252] text-white rounded-md hover:bg-[#e04848]">
              Subscribe
            </button>

            <div className="flex items-start gap-2 mt-4 text-[13px]">
              <input type="checkbox" className="mt-1 accent-[#ff5252]" />
              <span>I agree to the terms and conditions and the privacy policy</span>
            </div>
          </div>

        </div>
      </div>
      <div className="w-full bg-white border-t border-gray-200">
  <div className="max-w-[1200px] mx-auto flex items-center py-4 px-5">

    {/* LEFT : Social icons */}
    <div className="w-1/3 flex items-center gap-3">
      {[PiYoutubeLogoLight, CiInstagram, CiFacebook, CiTwitter].map((Icon, i) => (
        <Link
          key={i}
          to="/youtube"
          className="w-[36px] h-[36px] border border-gray-300 rounded-full flex items-center justify-center hover:border-[#ff5252] hover:text-[#ff5252] transition"
        >
          <Icon size={18} />
        </Link>
      ))}
    </div>

    {/* CENTER : Copyright */}
    <div className="w-1/3 text-center">
      <p className="text-[13px] text-gray-600">
        © 2026 - Ecommerce Template
      </p>
    </div>

    {/* RIGHT : Payment icons */}
    <div className="w-1/3 flex items-center justify-end pl-3">
      <img src="./footer_img/img1.png" alt="" className="h-[36px]" />
      <img src="./footer_img/img2.png" alt="" className="h-[36px]" />
      <img src="./footer_img/img3.png" alt="" className="h-[36px]" />
      <img src="./footer_img/img4.png" alt="" className="h-[36px]" />
      <img src="./footer_img/img5.png" alt="" className="h-[36px]" />
    </div>

  </div>
</div>

    </footer>

  );
}

export default Footer;
