// import { Search } from "lucide-react";
// import SidebarCard from "./SidebarCard";
// import SidebarTab from "./SidebarTab";
// import UpgradeToProCard from "./UpgradeToProBadge";
// import UserProfile from "./UserProfile";

// const sidebarLinks = [
//   {
//     title: "MAIN",
//     links: [
//       {
//         name: "Dashboard",
//         path: "/dashboard",
//         icon: "/icons/sidebar/menu-square.svg",
//       },
//       {
//         name: "Performance",
//         path: "/dashboard/performance",
//         icon: "/icons/sidebar/chart-bar-line.svg",
//       },
//     ],
//   },
//   {
//     title: "GENERAL",
//     links: [
//       {
//         name: "Sales",
//         path: "/dashboard/sales",
//         icon: "/icons/sidebar/money-bag.svg",
//       },
//       {
//         name: "Inventory",
//         path: "/dashboard/inventory",
//         icon: "/icons/sidebar/package.svg",
//       },
//       {
//         name: "Transactions",
//         path: "/dashboard/transactions",
//         icon: "/icons/sidebar/money.svg",
//       },
//       {
//         name: "Expenses",
//         path: "/dashboard/expenses",
//         icon: "/icons/sidebar/calculate.svg",
//       },
//       {
//         name: "Listings",
//         path: "/dashboard/listings",
//         icon: "/icons/sidebar/search-list.svg",
//       },
//       {
//         name: "Shipping",
//         path: "/dashboard/shipping",
//         icon: "/icons/sidebar/package.svg",
//       },
//     ],
//   },
//   {
//     title: "EXTRAS",
//     links: [
//       {
//         name: "Live Chat",
//         path: "/dashboard/live-chat",
//         icon: "/icons/sidebar/chatting.svg",
//       },
//       {
//         name: "Help Center",
//         path: "/dashboard/help-center",
//         icon: "/icons/sidebar/help-circle.svg",
//       },
//       {
//         name: "Settings",
//         path: "/dashboard/settings",
//         icon: "/icons/sidebar/settings.svg",
//       },
//     ],
//   },
// ];

// const Sidebar = () => {
//   return (
//     <aside className='w-60 min-w-60 bg-background-tertiary shadow-lg py-4 px-3 text-white h-screen'>
//       <div className='h-full flex flex-col'>
//         {/* sidebar header */}
//         <div className='mb-4'>
//           <SidebarCard>
//             <div className='flex gap-2 items-center'>
//               <div className='w-9 h-9 rounded-lg bg-cyan-300' />
//               <div className='flex flex-col gap-[1px]'>
//                 <p className='text-xs font-normal text-lightGrey'>Workspace</p>
//                 <p className='text-sm font-normal text-white'>Selly</p>
//               </div>
//             </div>
//           </SidebarCard>
//         </div>

//         {/* search input */}
//         <div className='mb-6'>
//           <div className='bg-surface shadow-glass rounded-lg'>
//             <div className='relative'>
//               <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
//                 <Search className='w-4 h-4 text-gray-400' />
//               </div>
//               <input
//                 type='text'
//                 placeholder='Search...'
//                 className='w-full bg-transparent border-none outline-none text-sm text-gray-300 placeholder-gray-400 pl-10 pr-12 py-2 px-3 focus:text-white'
//               />
//               <div className='absolute inset-y-0 right-0 pr-3 flex items-center'>
//                 <span className='text-xs text-gray-400 font-mono'>⌘K</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* sidebar links - with flex-1 to take available space */}
//         <div className='flex-1 flex flex-col gap-6 overflow-y-auto'>
//           {sidebarLinks.map((section, sectionIndex) => (
//             <div key={sectionIndex} className='flex flex-col gap-3'>
//               <p className='text-xs text-text-quaternary uppercase font-medium px-1'>
//                 {section.title}
//               </p>
//               <div className='flex flex-col gap-1'>
//                 {section.links.map((link, linkIndex) => (
//                   <SidebarTab
//                     key={linkIndex}
//                     name={link.name}
//                     path={link.path}
//                     iconPath={link.icon}
//                   />
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom section - upgrade and user profile */}
//         <div className='mt-auto flex flex-col gap-4 pt-4'>
//           {/* upgrade to pro card */}
//           <UpgradeToProCard />
//           {/* separator */}
//           <div className='h-[1px] border-[1.11px] border-[#0D0D0D] shadow-separator' />
//           {/* user profile */}
//           <UserProfile />
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;
