// import Image from "next/image";
// import React, { useState } from "react";
// import ToggleSwitch from "./ToggleSwitch";
// import Link from "next/link";

// const ProfileDropdown = () => {
//   const [isDarkMode, setIsDarkMode] = useState(false);

//   const handleThemeToggle = () => {
//     setIsDarkMode(!isDarkMode);
//     // The parent component can handle the actual theme switching logic
//     console.log("Theme toggled:", !isDarkMode);
//   };

//   const menuItems = [
//     {
//       iconPath: "/icons/sidebar/user.svg",
//       label: "Profile",
//       href: "/profile",
//     },
//     {
//       iconPath: "/icons/sidebar/puzzle.svg",
//       label: "Integrations",
//       href: "/integrations",
//     },
//     {
//       iconPath: "/icons/sidebar/profile-setting.svg",
//       label: "Settings",
//       href: "/settings",
//     },
//     {
//       iconPath: "/icons/sidebar/message.svg",
//       label: "Feedback",
//       href: "/feedback",
//     },
//     {
//       iconPath: "/icons/sidebar/logout.svg",
//       label: "Log out",
//       href: "/logout",
//     },
//   ];

//   return (
//     <div className='bg-background-dropdown rounded-lg shadow-profile-dropdown border border-border-dropdown p-2 min-w-[270px]'>
//       {/* User Info Header */}
//       <div className='flex flex-col gap-3 p-3 border-b border-border-alpha-8 mb-2'>
//         <div className='flex items-center justify-between w-full'>
//           <div className='flex items-center gap-3'>
//             <Image
//               width={40}
//               height={40}
//               src='/images/john_doe.jpg'
//               alt='John Doe'
//               className='object-cover w-8 h-8 rounded-full'
//             />

//             <div className='flex flex-col gap-1'>
//               <p className='text-sm font-medium text-white'>John Doe</p>
//               <p className='text-xs text-lightGrey'>Administrator</p>
//             </div>
//           </div>
//           <div className='flex items-center gap-3 px-[10px] py-0 h-[18px] w-fit bg-background-badge rounded-full shadow-badge'>
//             <span className='text-xs text-white font-normal'>Basic</span>
//           </div>
//         </div>
//         {/* theme switch */}
//         <div className='flex items-center justify-between'>
//           <div className='flex items-center gap-3'>
//             <Image
//               src='/icons/sidebar/moon.svg'
//               alt='Theme Switch'
//               width={16}
//               height={16}
//             />
//             <p className='text-sm text-text-primary font-normal'>Dark Mode</p>
//           </div>
//           <ToggleSwitch isOn={isDarkMode} onClick={handleThemeToggle} />
//         </div>
//       </div>

//       {/* Menu Items */}
//       <div className='space-y-1'>
//         {menuItems.map((item, index) => (
//           <div key={index}>
//             <Link
//               href={item.href}
//               className='w-full flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-surface-alpha-4 rounded-md transition-colors duration-150'
//             >
//               <Image
//                 src={item.iconPath}
//                 alt={item.label}
//                 width={16}
//                 height={16}
//                 className='w-4 h-4'
//               />
//               <span className='text-text-primary text-sm font-normal'>
//                 {item.label}
//               </span>
//             </Link>
//             {/* Border after Settings (index 2) */}
//             {index === 2 && <div className='h-[1px] bg-border-alpha-8 my-1' />}
//           </div>
//         ))}
//       </div>

//       <div className='flex items-center justify-between p-3'>
//         <p className='text-xs text-soft400 font-normal'>V1.5.69</p>
//         <div className='w-1 h-1 rounded-full bg-white' />

//         <p className='text-xs text-soft400 font-normal'>Terms & Conditions</p>
//         <div className='w-1 h-1 rounded-full bg-white' />

//         <p className='text-xs text-soft400 font-normal'>Import</p>
//       </div>
//     </div>
//   );
// };

// export default ProfileDropdown;
