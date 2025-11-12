// "use client";
// import { ChevronRight } from "lucide-react";
// import Image from "next/image";
// import { useState, useEffect, useRef } from "react";
// import ProfileDropdown from "./ProfileDropdown";

// interface UserProfileProps {
//   name?: string;
//   role?: string;
//   avatar?: string;
//   isVerified?: boolean;
// }

// const UserProfile = ({
//   name = "John Doe",
//   role = "Administrator",
//   avatar = "https://via.placeholder.com/32",
//   isVerified = true,
// }: UserProfileProps) => {
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   const toggleDropdown = () => {
//     setIsDropdownOpen(!isDropdownOpen);
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target as Node)
//       ) {
//         setIsDropdownOpen(false);
//       }
//     };

//     if (isDropdownOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [isDropdownOpen]);

//   return (
//     <div className='relative' ref={dropdownRef}>
//       <div
//         className='rounded-lg p-3 cursor-pointer hover:bg-background-dropdown transition-colors duration-200'
//         onClick={toggleDropdown}
//       >
//         <div className='flex items-center justify-between'>
//           <div className='flex items-center gap-3'>
//             {/* Avatar */}
//             <div className='w-8 h-8 rounded-full overflow-hidden'>
//               <Image
//                 width={32}
//                 height={32}
//                 src='/images/john_doe.jpg'
//                 alt={name}
//                 className='w-full h-full object-cover'
//               />
//             </div>

//             {/* User Info */}
//             <div className='flex flex-col'>
//               <div className='flex items-center gap-2'>
//                 <p className='text-sm font-medium text-white'>{name}</p>
//                 {isVerified && (
//                   <Image
//                     src='/icons/sidebar/verified-icon.svg'
//                     alt='Verified Icon'
//                     width={16}
//                     height={16}
//                   />
//                 )}
//               </div>
//               <p className='text-xs text-lightGrey'>{role}</p>
//             </div>
//           </div>

//           {/* Chevron */}
//           <div
//             className={`transition-transform duration-200 ${
//               isDropdownOpen ? "rotate-90" : "rotate-0"
//             }`}
//           >
//             <ChevronRight className='w-4 h-4 text-gray-400' />
//           </div>
//         </div>
//       </div>

//       {/* Dropdown */}
//       <div
//         className={`absolute bottom-full left-0 right-0 mb-2 transition-all duration-300 ease-in-out transform ${
//           isDropdownOpen
//             ? "opacity-100 translate-y-0 scale-100"
//             : "opacity-0 translate-y-2 scale-95 pointer-events-none"
//         }`}
//       >
//         <ProfileDropdown />
//       </div>
//     </div>
//   );
// };

// export default UserProfile;
