"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import InputText from "@/components/ui/InputText";

const VerifyOTP = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [otpStatus, setOtpStatus] = useState<"default" | "success" | "error">(
    "default"
  );
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Reset status when user starts typing
    if (otpStatus !== "default") {
      setOtpStatus("default");
    }

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if OTP is complete and validate
    const completeOtp = [...newOtp];
    completeOtp[index] = value;
    if (completeOtp.every((digit) => digit !== "")) {
      validateOtp(completeOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 4);
    const newOtp = pastedData
      .split("")
      .concat(Array(4 - pastedData.length).fill(""));
    setOtp(newOtp);

    // Focus the last filled input or the first empty one
    const lastFilledIndex = Math.min(pastedData.length - 1, 3);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  const validateOtp = (otpString: string) => {
    if (otpString.length === 4) {
      if (otpString === "1111") {
        setOtpStatus("success");
        setTimeout(() => {
          // Navigate to dashboard
          window.location.href = "/dashboard";
        }, 1000); // Delay to show success state
      } else {
        setOtpStatus("error");
        // Clear OTP after showing error
        setTimeout(() => {
          setOtp(["", "", "", ""]);
          setOtpStatus("default");
          inputRefs.current[0]?.focus();
        }, 2000);
      }
    }
  };

  const handleResend = () => {
    setTimeLeft(30);
    setCanResend(false);
    setOtp(["", "", "", ""]);
    setOtpStatus("default");
    inputRefs.current[0]?.focus();
    // Add your resend logic here
    alert("Verification code resent!");
  };

  const handleNext = () => {
    const otpString = otp.join("");
    if (otpString.length === 4) {
      validateOtp(otpString);
    } else {
      alert("Please enter the complete verification code");
    }
  };

  return (
    <div className='w-full max-w-[432px] px-4 sm:px-0 flex flex-col items-center justify-center'>
      <div className='flex flex-col items-center justify-center gap-4'>
        <Image
          src='/images/profile_icon_with_flakes.svg'
          alt='Verification Icon'
          width={194}
          height={48}
        />
        <div className='flex flex-col gap-4 w-full max-w-[418px]'>
          <h1 className='text-white text-2xl sm:text-[32px] font-medium text-center'>
            Verify Your Account
          </h1>
          <p className='text-sm sm:text-base text-text-secondary text-center'>
            We&apos;ve sent a 4-digit verification code to your email. Enter the
            code below to secure your account and continue.
          </p>
        </div>
      </div>
      <div className='flex flex-col gap-4 mt-8 w-full'>
        {/* OTP Input Fields */}
        <div className='flex justify-center gap-3'>
          {otp.map((digit, index) => (
            <InputText
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type='number'
              width='sm'
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              placeholder={["3", "4", "2", "1"][index]}
              isOtp={true}
              otpStatus={otpStatus}
              className='w-12 h-12'
            />
          ))}
        </div>

        {/* Resend Code */}
        <div className='text-left mt-4'>
          <p className='text-sm' style={{ color: "rgba(255, 255, 255, 0.6)" }}>
            Didn&apos;t get the code?{" "}
            {canResend ? (
              <button
                onClick={handleResend}
                className='hover:opacity-80 transition-opacity font-medium underline text-blue-700'
              >
                Resend
              </button>
            ) : (
              <span
                className='font-medium'
                style={{ color: "rgba(255, 255, 255, 1)" }}
              >
                Resend in {timeLeft}s
              </span>
            )}
          </p>
        </div>

        <div className='flex justify-between gap-4 mt-6 w-full'>
          <Button
            //   onClick={onBack}
            width='fit'
            variant='secondary'
          >
            Back
          </Button>
          <Button onClick={handleNext} width='fit'>
            Next
          </Button>
        </div>

        <div className='text-center mt-4'>
          <p className='text-sm text-text-secondary'>
            Need help?{" "}
            <button className='text-white hover:text-blue-300 transition-colors font-medium'>
              Contact Support
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
