import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from '../assets/logo.png'
import { CiSearch } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { MdWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { MdOutlinePool } from "react-icons/md";
import { GiWoodCabin } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";
import { authDataContext } from '../Context/authDataContext';


function Nav() {
   let [showpopup, setShowpopup] = useState(false)
   let {userData, setUserData} = useContext(authDataContext);
   
   let navigate = useNavigate();
   let {serverUrl} = useContext(authDataContext);
   const handleLogOut = async () => {
      try {
       let result = await axios.post(serverUrl + "/api/auth/logout", {}, { withCredentials: true });
       setUserData(null);
       console.log(result);
      } catch (error){
       console.log(error);
      }

   }
  return (
    <div>
      <nav className="w-full min-h-[80px] border-b border-[#dcdcdc] px-[30px] flex items-center justify-between">
           <img
        src={logo}
        alt="Airbnb logo"
        className="w-32 h-auto object-contain"
      />
         
      <div className='flex items-center justify-center gap-[10px] relative'>
        <span className='text-[15px] cursor-pointer rounded-[50px] hover:bg-[#f0f0f0] p-[10px] px-[10px] hidden md:block'>List your Home</span>
      <button className='px-[12px] py-[8px] flex items-center justify-center gap-[10px] border-[1px] border-[#8d8d8d] rounded-[50px] hover:shadow-lg' onClick={() => setShowpopup(!showpopup)}>
  <span><GiHamburgerMenu className='w-[20px] h-[20px]' /></span> 
   {userData  == null && <span><CgProfile className='w-[20px] h-[20px]' /></span>
   }
  {userData != null&& <span className='w-[20px] h-[20px] bg-[#080808] text-[white] rounded-full flex itmes-center justify-center'>{userData?.name.slice(0, 1)}</span>}
</button>
{showpopup && <div className='w-[160px] h-[200px] absolute bg-slate-50 top-[150%] right-[10%] border-[#aaa9a9] z-10 rounded-lg md:right-[10px]'>
   <ul className='w-full text-[17px] flex flex-col justify-start py-[8px]'>
{!userData && (
  <li
    className="w-full px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer"
    onClick={() => {
      navigate("/login");
      setShowpopup(false);
    }}
  >
    Login
  </li>
)}

   <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer' onClick={handleLogOut}>
    Logout
   </li>
   <div className='w-[100%] h-[1px] bg-[#c1c0c0]'></div>
   <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer'>List your Home</li>
   <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer'>My Listing</li>
   <li className='w-[100%] px-[15px] py-[10px] hover:bg-[#f4f3f3] cursor-pointer'>Check Booking</li>
</ul>
</div>
}
      </div>
      </nav>
      <div className='w-[100%] relative  justify-center  flex items-center px-[10px] py-[10px]'>
         <div className='w-[35%] relative  md:block hidden justify-center items-center'>
        <input type="text" className='w-[100%] px-[30px] py-[10px] border-[2px] border-[#bdbaba] outline-none overflow-auto rounded-[30px] text-[15px]' placeholder='Any Where | Any Location  | Any City' />
        <button className='absolute p-[10px] rounded-[50px] bg-[red] right-[2%] top-[5px]'>
          <CiSearch className='w-[15px] h-[15px] text-[white]' /></button></div>
      </div>
   <div  className='w-[100vw] h-[85px] bg-white flex items-center justify-center gap-[30px] p-[20px] cursor-pointer overflow-auto md:justify-center px-[15px]'>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5]'>
  <MdWhatshot className='w-[30px] h-[30px] text-black' />
  <h3>Trending</h3>
     </div>

     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5]'>
  <GiFamilyHouse className='w-[30px] h-[30px] text-black' />
  <h3>Villa</h3>
     </div>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5] text-nowrap'>
  <MdBedroomParent className='w-[30px] h-[30px] text-black' />
  <h3>Farm House</h3>
     </div>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5] text-nowrap'>
  <MdOutlinePool className='w-[30px] h-[30px] text-black' />
  <h3>Pool House</h3>
     </div>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5]'>
  <GiWoodCabin className='w-[30px] h-[30px] text-black' />
  <h3>Rooms</h3>
     </div>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5]'>
  <SiHomeassistantcommunitystore className='w-[30px] h-[30px] text-black' />
  <h3>Flat</h3>
     </div>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5]'>
  <IoBedOutline className='w-[30px] h-[30px] text-black' />
  <h3>PG</h3>
     </div>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5]'>
  <FaTreeCity className='w-[30px] h-[30px] text-black' />
  <h3>Cabins</h3>
     </div>
     <div className='flex items-center justify-center flex-col hover:border-b-[2px] border-[#a6a5a5]'>
  <BiBuildingHouse className='w-[30px] h-[30px] text-black' />
  <h3>Shops</h3>
     </div>
   
    </div>
 
 </div>
 );
}
export default Nav;

