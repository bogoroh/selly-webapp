// "use client";
// import React from "react";
// import Image from "next/image";
// import { AuthStepper } from "@/app/auth/_components/AuthStepper";
// import { usePathname } from "next/navigation";

// type LayoutProps = {
//   children: React.ReactNode;
// };

// const Layout = ({ children }: LayoutProps) => {
//   const pathname = usePathname();
//   const isSignupFlow = pathname.startsWith("/auth/signup");
//   return (
//     <div className='bg-background-primary'>
//       <div className='bg-background-primary flex min-h-screen h-full overflow-hidden relative max-w-[1440px] mx-auto'>
//         {/* left side */}
//         <div className='hidden xl:flex w-[45vw] flex-col relative z-[1]'>
//           {/* Light glow effect from top center */}
//           <div
//             className='absolute -top-[250px] left-1/2 -translate-x-1/2
//            w-[800px] h-[800px]
//            bg-[radial-gradient(circle,rgba(15,82,203,0.25)_0%,rgba(6,8,29,0)_70%)]
//            blur-[140px] z-0'
//           />
//           {/* Top content */}
//           <div className='pt-28 flex flex-col gap-8 items-center justify-center h-[40%] relative z-[2]'>
//             <Image
//               src='/images/logo.avif'
//               alt='Selly Logo'
//               width={51}
//               height={51}
//             />
//             <div className='flex flex-col gap-6 w-[418px]'>
//               <h1 className='text-white text-5xl font-medium text-center'>
//                 Launch Your Store in Minutes
//               </h1>
//               <p className='text-base text-text-secondary text-center'>
//                 We&apos;ll guide you through setting up your first listings,
//                 choosing your dashboard tools, and getting ready to sell
//               </p>
//             </div>
//           </div>
//         </div>
//         {/* Right side background image */}{" "}
//         <Image
//           src='/images/dashboard.png'
//           alt='Dashboard'
//           width={5760}
//           height={2892}
//           // fill
//           className='hidden xl:block absolute max-h-[60%] max-w-[70%] z-0 -bottom-10'
//         />
//         <div className='w-full xl:w-[60vw] relative'>
//           {/* Light glow effect for mobile/tablet - same as left section */}
//           <div
//             className='xl:hidden absolute -top-[250px] left-1/2 -translate-x-1/2
//            w-[800px] h-[800px]
//            bg-[radial-gradient(circle,rgba(15,82,203,0.25)_0%,rgba(6,8,29,0)_70%)]
//            blur-[140px] z-0'
//           />
//           <div className='flex items-center justify-center h-full'>
//             <div
//               className='flex flex-col gap-4 items-center justify-between rounded-none xl:rounded-[10px] h-full w-full xl:h-[98%] xl:w-[98%] bg-transparent xl:bg-background-secondary border-0 xl:border xl:border-border-light shadow-none xl:shadow-card backdrop-blur-0 xl:backdrop-blur-strong py-6 px-4 xl:py-10 relative z-[1]'
//               style={{
//                 backgroundColor: "var(--background-auth-right)",
//                 border: "var(--border-auth-right)",
//                 backdropFilter: "var(--backdrop-blur-auth)",
//                 boxShadow: "var(--shadow-auth-right)",
//               }}
//             >
//               {/* header */}
//               {isSignupFlow ? <AuthStepper /> : <div className='h-[44px]' />}
//               {children}
//               {/* footer */}
//               <div className='w-full flex flex-col md:flex-row items-center justify-center md:justify-between text-xs md:text-sm text-text-secondary px-4 md:px-8 xl:px-16 gap-4 md:gap-0'>
//                 <p className='text-center md:text-left text-xs'>
//                   Copyright © 2025 Selly. All rights reserved.
//                 </p>
//                 <div className='flex items-center gap-2 md:gap-6'>
//                   <a
//                     href='#'
//                     className='text-text-primary text-xs hover:text-text-secondary transition-colors'
//                   >
//                     Term & Conditions
//                   </a>
//                   <div className='w-1 h-1 bg-[#DCE4E833] rounded-full'></div>
//                   <a
//                     href='#'
//                     className='text-text-primary text-xs hover:text-text-secondary transition-colors'
//                   >
//                     Privacy Policy
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Layout;
