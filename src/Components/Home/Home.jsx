import React from "react";
import logo from "/public/image2.png";
import logo2 from "/public/logo.png";

import {
  FaFacebookF,
  FaShopify ,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaPhoneAlt,
  FaLocationArrow,
  FaBookOpen,
  FaTelegramPlane ,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { IoLocationOutline } from "react-icons/io5";
import { TbWorld } from "react-icons/tb";



export default function Home() {
  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-white bg-[#900000]   bg-center bg-repeat"
    //   style={{ backgroundImage: `url(${bgImage})`,
    //  backgroundSize: "100% 100%", }}
      
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 md:bg-black/50 bg-black/30 "></div> */}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <img
          src={logo}
          alt="logo"
          className="h-100 md:px-15 md:w-100 pr-0 py-0 mb-1 "
        />
        <img
          src={logo2}
          alt="logo"
          className="h-56 md:px-15 md:w-full pr-0 py-0 mb-0  "
        />

        

        <div className="flex flex-col gap-4 w-64 my-4">
   
          <a
            href="https://www.facebook.com/maestroburgeregy/"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-blue-600 py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <FaFacebookF size={20} />  Facebook{" "}
          </a>{" "}

          <a
            href="https://www.instagram.com/maestroburger_eg/?hl=en"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-[#E4405F] py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <FaInstagram size={20} />  Instagram{" "}
          </a>{" "}
             <a
            href="https://www.tiktok.com/@maestroburger_eg"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-5 bg-[#000000] py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <FaTiktok size={20} />  Tiktok{" "}
          </a>{" "}

<a
  href="tel:01153526455"
  className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-[#ffffff] text-black py-3 rounded-lg hover:scale-105 transition"
>
  <FaPhoneAlt size={20} />
  01153526455
</a>

<a
  href="tel:01222239983"
  className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-[#ffffff] text-black py-3 rounded-lg hover:scale-105 transition"
>
  <FaPhoneAlt size={20} />
  01222239983
</a>
          <a
            href="https://maps.app.goo.gl/7eMdgYrV5WGDn8gF6?g_st=iw"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-[#ffffff] text-black py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <IoLocationOutline size={20} />  فرع مدينة نصر{" "}
          </a>{" "}
            <a
            href="https://maps.app.goo.gl/P9sor2Lomx7JfSWL8?g_st=iw"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-3 bg-[#ffffff] text-black py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <IoLocationOutline size={20} />  فرع مصر الجديدة{" "}
          </a>{" "}
  
  
          <a
            href="https://www.maestro-burger.com"
            target="_blank"
            className="flex items-center font-semibold hover:font-bold justify-center gap-5 bg-[#ffffff] text-black py-3 rounded-lg hover:scale-105 transition"
          >
            {" "}
            <TbWorld  size={22} />  Website {" "}
          </a>{" "}
        
        </div>
      </div>
    </div>
  );
}
