"use client";

import { useState } from "react";
import Image from "next/image";
import InputText from "@/components/ui/InputText";
import Checkbox from "@/components/ui/CheckBox";
import Button from "@/components/ui/Button";
import Link from "next/link";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className='w-full max-w-[432px] px-4 sm:px-0 flex flex-col items-center justify-center'>
      <div className='flex flex-col items-center justify-center gap-4'>
        <Image
          src='/images/logo.avif'
          alt='Selly Logo'
          width={51}
          height={51}
        />
        <div className='flex flex-col gap-4 w-full max-w-[418px]'>
          <h1 className='text-white text-2xl sm:text-[32px] font-medium text-center'>
            Welcome back 👋
          </h1>
          <p className='text-sm sm:text-base text-text-secondary text-center'>
            Sign in to access your account and manage everything in one place
          </p>
        </div>
      </div>
      <div className='flex flex-col gap-4 mt-8 w-full'>
        <InputText
          label='Email'
          placeholder='johncornor@mail.com'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputText
          label='Password '
          placeholder='Enter your password'
          type='password'
          showPasswordToggle
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className='flex items-center justify-between mb-5'>
          <Checkbox
            checked={isChecked}
            onChange={setIsChecked}
            label='Remember me'
            labelClassName='text-xs'
          />

          <Link
            className='text-xs font-medium text-white'
            href='/auth/reset-password'
          >
            Forget your password?
          </Link>
        </div>

        <Button
          onClick={() => alert("Fit clicked!")}
          width='full'
          className='text-xs'
        >
          Sign in
        </Button>

        <div className='text-center mt-4'>
          <p className='text-sm text-text-secondary'>
            Don&apos;t have account?{" "}
            <Link
              href='/auth/signup'
              className='text-xs text-white hover:text-blue-300 transition-colors font-medium'
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
