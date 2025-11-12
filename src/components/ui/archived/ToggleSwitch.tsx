// "use client";
// interface ToggleSwitchProps {
//   isOn: boolean;
//   onClick: () => void;
//   disabled?: boolean;
//   className?: string;
// }

// const ToggleSwitch = ({
//   isOn,
//   onClick,
//   disabled = false,
//   className = "",
// }: ToggleSwitchProps) => {
//   return (
//     <button
//       type='button'
//       onClick={onClick}
//       disabled={disabled}
//       className={`
//         relative inline-flex items-center
//         w-8 h-[18px] p-[2px]
//         bg-background-toggle-track
//         rounded-full shadow-toggle-track
//         transition-all duration-200 ease-in-out
//         focus:outline-none
//         ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
//         ${className}
//       `}
//       role='switch'
//       aria-checked={isOn}
//       aria-label='Toggle switch'
//     >
//       {/* Thumb */}
//       <div
//         className={`
//           w-[14px] h-[14px]
//           bg-background-toggle-thumb
//           rounded-full shadow-toggle-thumb
//           transition-all duration-200 ease-in-out
//           ${isOn ? "translate-x-[14px]" : "translate-x-0"}
//         `}
//         style={{
//           borderRight: "1.01px solid rgba(255, 255, 255, 0.7)",
//           borderBottom: "1.01px solid rgba(255, 255, 255, 0.7)",
//           borderLeft: "1.01px solid rgba(255, 255, 255, 0.7)",
//         }}
//       />
//     </button>
//   );
// };

// export default ToggleSwitch;
