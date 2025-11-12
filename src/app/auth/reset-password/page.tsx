"use client";

import { useState } from "react";
import Image from "next/image";
import InputText from "@/components/ui/InputText";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ResetPassword = () => {
  const [email, setEmail] = useState("");

  const router = useRouter();

  const handleSendResetLink = () => {
    // Handle send reset link logic here
    alert("Reset link sent to your email!");
  };

  return (
    <div className='w-[432px] flex flex-col items-center justify-center gap-4'>
      <Image
        src='/images/lock_icon_with_flakes.png'
        alt='Selly Logo'
        width={194}
        height={48}
      />
      <div className='flex flex-col gap-4 w-[418px]'>
        <h1 className='text-white text-[32px] font-medium text-center'>
          Reset your password
        </h1>
        <p className='text-base text-text-secondary text-center'>
          Enter the email address linked to your account, and we&apos;ll send
          you instructions to reset your password.
        </p>
      </div>
      <div className='flex flex-col gap-4 mt-8 w-full'>
        <InputText
          label='Email Address'
          placeholder='Enter your email address'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className='flex justify-between mt-6'>
          <Button
            onClick={() => router.back()}
            width='fit'
            className='flex-1'
            variant='secondary'
          >
            Back
          </Button>
          <Button onClick={handleSendResetLink} width='fit' className='flex-1'>
            Send Reset Link
          </Button>
        </div>

        <div className='text-center mt-4'>
          <p className='text-sm text-text-secondary'>
            Remember your password?{" "}
            <Link
              href='/auth/login'
              className='text-white hover:text-blue-300 transition-colors font-medium'
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
