import Button from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CheckMailPage = () => {
  return (
    <div className='w-[432px] flex flex-col items-center justify-center gap-10'>
      <Image
        src='/images/mail_icon_with_flakes.png'
        alt='Selly Logo'
        width={194}
        height={48}
      />
      <div className='flex flex-col  w-[432px]'>
        <h1 className='text-white text-[32px] font-medium text-center'>
          Check your inbox{" "}
        </h1>
        <p className='text-base text-text-secondary text-center'>
          We’ve sent a password reset link to{" "}
          <span className='text-text-primary text-base font-normal'>
            Jhoncornor@email.com.
          </span>{" "}
          Please check your inbox and follow the instructions to set a new
          password.
        </p>
      </div>
      <div className='flex flex-col gap-10 w-full'>
        <div className='flex justify-between'>
          <Button
            // onClick={() => alert("Checking email...")}
            width='full'
            className='flex-1'
          >
            Check my inbox
          </Button>
        </div>

        <div className='text-center'>
          <p className='text-sm text-text-secondary'>
            Didn&apos;t get the email?{" "}
            <Link
              href='/auth/login'
              className='text-white hover:text-blue-300 transition-colors font-medium'
            >
              Resend link
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CheckMailPage;
