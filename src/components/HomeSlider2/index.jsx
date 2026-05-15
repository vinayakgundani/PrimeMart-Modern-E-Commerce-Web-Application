// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


import Button  from '@mui/material/Button'; 
// import required modules
import { EffectFade, Navigation, Pagination ,Autoplay} from 'swiper/modules';



export default function HomeSlider2() {
  return (
    <div className="rounded-2xl overflow-hidden bg-white">
      <Swiper
        spaceBetween={30}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        modules={[EffectFade, Navigation, Pagination,Autoplay]}
        className="HomeSlider2Swiper h-[450px]"
      >
       <SwiperSlide className="relative">
  <img
    src="./homesliders2/img1.png"
    className="w-full h-full object-cover"
  />

  <div
    className="
      info
      absolute top-0 right-0
      h-full w-[50%]
      flex flex-col justify-center
      p-8 z-50
      opacity-0 translate-x-full
      transition-all duration-[900ms] ease-in-out
    "
  >
    <h4 className="text-[20px] font-[500] mb-4">
      Big Saving Days Sale
    </h4>

    <h2 className="text-[35px] font-[700]">
      Women Solid Round Green T-shirt
    </h2>

    <h3 className=' flex items-center gap-2 text-[18px] fonr-[500] w-full mt-2 mb-3 text-left'>Starting At Only <span className='text-[#ff5252] text-[35px] font-[700]'>$59.00</span> </h3>

    <Button className="btn-org w-fit">SHOP NOW</Button>
  </div>
</SwiperSlide>


        <SwiperSlide>
          <img
            src="./homesliders2/img2.png"
            className="w-full h-full object-cover"
          />
          <div  className="
      info
      absolute top-0 right-0
      h-full w-[50%]
      flex flex-col justify-center
      p-8 z-50
      opacity-0 translate-x-full
      transition-all duration-[900ms] ease-in-out
    ">
            <h4 className='text-[20px] font-[500] w-full mb-4'>Big Saving Days Sale</h4>
            <h2 className=' w-full text-[35px] font-[700]'>Buy Modern Chair In Black Color</h2>
            <h3 className=' flex items-center gap-2 text-[18px] fonr-[500] w-full mt-2 mb-3 text-left'>Starting At Only <span className='text-[#ff5252] text-[35px] font-[700]'>$99.00</span> </h3>
            <div className='w-full p-1'>
              <Button className='btn-org'>SHOP NOW</Button>
            </div>
            
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

