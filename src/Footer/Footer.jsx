import React from "react";
import youtube_icon from "../assets/youtube_icon.png";
import instagram_icon from "../assets/instagram_icon.png";
import twitter_icon from "../assets/twitter_icon.png";
import facebook_icon from "../assets/facebook_icon.png";

function Footer() {
  const footerMenus = [
    { id: 1, name: "Audio Description" },
    { id: 2, name: "Investor Relations" },
    { id: 3, name: "Legal Notices" },
    { id: 4, name: "Help Centre" },
    { id: 5, name: "Jobs" },
    { id: 6, name: "Cookie Preferences" },
    { id: 7, name: "Gift Cards" },
    { id: 8, name: "Terms of Use" },
    { id: 9, name: "Corporate Information" },
    { id: 10, name: "Media Centre" },
    { id: 11, name: "Privacy" },
    { id: 12, name: "Contact Us" },
  ];

  return (
    <>
      <footer className="p-[30px 4%] max-w-[1000px] mx-auto">
        <div className="flex gap-5 my-5">
          <img src={youtube_icon} alt="" className="w-[30px] cursor-pointer"/>
          <img src={instagram_icon} alt="" className="w-[30px] cursor-pointer"/>
          <img src={twitter_icon} alt="" className="w-[30px] cursor-pointer"/>
          <img src={facebook_icon} alt="" className="w-[30px] cursor-pointer"/>
        </div>

        <ul className="grid grid-cols-4 gap-4 text-white my-[15px]">
          { footerMenus.map(menu => (
            <li key={menu.id}>{ menu.name }</li>
          )) }
        </ul>
      </footer>
    </>
  );
}

export default Footer;
