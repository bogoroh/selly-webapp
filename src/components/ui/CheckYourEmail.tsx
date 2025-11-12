"use client";

import React from "react";
import Image from "next/image";
import Button from "./Button";

interface CheckYourEmailProps {
  onBack: () => void;
  email?: string;
}

const CheckYourEmail = ({
  onBack,
  email = "Jhoncornor@email.com",
}: CheckYourEmailProps) => {
  const handleCheckEmail = () => {
    // Handle check email logic here
    alert("Opening email client...");
  };

  const handleResendLink = () => {
    // Handle resend link logic here
    alert("Password reset link resent!");
  };

  return (
    <div className='w-[60vw] relative'>
      <div className='flex items-center justify-center h-full'>
        <div className='flex flex-col gap-4 items-center justify-center rounded-[10px] h-[98%] w-[98%] bg-background-secondary pt-20 px-[135px] pb-10 border border-border-light shadow-card backdrop-blur-strong'>
          <div className='w-[432px] flex flex-col items-center justify-center gap-4'>
            {/* Email Icon */}
            <Image
              src='/images/mail_icon_with_flakes.png'
              alt='Verification Icon'
              width={194}
              height={48}
            />

            <div className='flex flex-col gap-4 w-[418px]'>
              <h1 className='text-white text-[32px] font-medium text-center'>
                Check your inbox
              </h1>
              <p className='text-base text-text-secondary text-center text-normal'>
                We&apos;ve sent a password reset link to{" "}
                <span className='text-white'>{email}</span>. Please check your
                inbox and follow the instructions to set a new password.
              </p>
            </div>

            <div className='flex flex-col gap-4 mt-8 w-full'>
              {/* Check Email Button */}
              <Button
                onClick={handleCheckEmail}
                width='full'
                className='w-full'
              >
                Check my email
              </Button>

              {/* Resend Link */}
              <div className='text-center mt-4'>
                <p className='text-sm text-text-secondary'>
                  Didn&apos;t get the email?{" "}
                  <button
                    onClick={handleResendLink}
                    className='text-white hover:text-blue-300 transition-colors font-medium underline'
                  >
                    Resend link
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='absolute bottom-5 left-0 right-0 w-full flex items-center justify-between px-[90px] py-4 text-sm text-text-secondary'>
        <p>Copyright © 2025 Selly. All rights reserved.</p>
        <div className='flex gap-6'>
          <a href='#' className='hover:text-white transition-colors'>
            Term & Conditions
          </a>
          <a href='#' className='hover:text-white transition-colors'>
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  );
};

export default CheckYourEmail;
