// "use client";

// import { DollarSign } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// interface SidebarTabProps {
//   name: string;
//   path: string;
//   iconPath: string;
// }

// const SidebarTab = ({ name, path, iconPath }: SidebarTabProps) => {
//   const pathname = usePathname();
//   const isActive = pathname === path;
//   return (
//     <Link
//       href={path}
//       className={`flex items-center gap-2 py-2 px-3 ${
//         isActive
//           ? "bg-[linear-gradient(0deg,rgba(255,255,255,0.09),rgba(255,255,255,0.09)),linear-gradient(0deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.1)_330.26%)] shadow-[0px_0px_0px_1px_#ffffff26,0px_4px_12px_-5px_#000000a8] rounded-lg"
//           : ""
//       }`}
//     >
//       <Image
//         src={iconPath}
//         alt={name}
//         width={16}
//         height={16}
//         className={`${isActive ? "brightness-0 invert" : ""}`}
//       />
//       <p
//         className={`text-sm font-regular ${
//           isActive ? "text-white" : "text-moderateGrey"
//         }`}
//       >
//         {name}
//       </p>
//     </Link>
//   );
// };

// export default SidebarTab;
