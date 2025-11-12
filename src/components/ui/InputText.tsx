import { forwardRef, InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputTextProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  showPasswordToggle?: boolean;
  placeholder?: string;
  width?: "full" | "fit" | "sm" | "md" | "lg" | "xl";
  isOtp?: boolean;
  otpStatus?: "default" | "success" | "error";
}

const InputText = forwardRef<HTMLInputElement, InputTextProps>(
  (
    {
      label,
      error,
      showPasswordToggle = false,
      type,
      id,
      placeholder,
      width = "full",
      isOtp = false,
      otpStatus = "default",
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    const inputType = showPasswordToggle
      ? showPassword
        ? "text"
        : "password"
      : type;

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    // Width classes mapping
    const getWidthClass = () => {
      switch (width) {
        case "fit":
          return "w-fit";
        case "sm":
          return "w-32";
        case "md":
          return "w-48";
        case "lg":
          return "w-64";
        case "xl":
          return "w-80";
        case "full":
        default:
          return "w-full";
      }
    };

    // Handle number input without controls
    const handleNumberInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (type === "number") {
        // Prevent number input controls (+, -, e, E, +, -, .)
        if (["e", "E", "+", "-", "."].includes(e.key)) {
          e.preventDefault();
        }
      }
    };

    // Get OTP status classes
    const getOtpStatusClasses = () => {
      if (!isOtp) return "";

      switch (otpStatus) {
        case "success":
          return "border-green-500 focus:border-green-500 focus:ring-green-500/20";
        case "error":
          return "border-red-500 focus:border-red-500 focus:ring-red-500/20";
        default:
          return "border-border-lighter focus:border-blue-500 focus:ring-blue-500/20";
      }
    };

    return (
      <div className={`flex flex-col gap-1 ${getWidthClass()}`}>
        {label && (
          <label
            htmlFor={inputId}
            className='text-xs font-normal text-text-secondary'
          >
            {label}
          </label>
        )}

        <div className='relative'>
          <input
            ref={ref}
            type={inputType}
            id={inputId}
            {...props}
            onKeyDown={handleNumberInput}
            className={`w-full text-white text-sm bg-surface-light backdrop-blur-light px-4 py-[10px] rounded-[10px] ${
              isOtp
                ? "text-center placeholder:text-center text-sm font-normal"
                : "placeholder:text-left"
            } ${showPasswordToggle ? "pr-12" : ""} ${
              type === "number"
                ? "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                : ""
            } ${
              isOtp
                ? getOtpStatusClasses()
                : "border border-border focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            }`}
            placeholder={placeholder}
          />

          {showPasswordToggle && (
            <button
              type='button'
              onClick={togglePasswordVisibility}
              className='absolute right-4 top-1/2 transform -translate-y-1/2'
            >
              {showPassword ? (
                <EyeOff className='w-4 h-4 text-text-secondary' />
              ) : (
                <Eye className='w-4 h-4 text-text-secondary' />
              )}
            </button>
          )}
        </div>

        {error && <p className='text-red-500 text-xs'>{error}</p>}
      </div>
    );
  }
);

InputText.displayName = "InputText";

export default InputText;
