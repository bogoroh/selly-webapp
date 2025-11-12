"use client";

import { useState } from "react";
import InputText from "@/components/ui/InputText";
import Checkbox from "@/components/ui/CheckBox";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { Pill } from "@/components/ui/Pill";

const SignupPage = () => {
  const [firstName, setFirstName] = useState("Jhon");
  const [lastName, setLastName] = useState("Cornor");
  const [email, setEmail] = useState("johncornor@mail.com");
  const [password, setPassword] = useState("********");
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className='w-full max-w-[432px] px-4 sm:px-0 flex flex-col items-center justify-center'>
      <div className='flex flex-col items-center justify-center gap-4'>
        <div className='flex flex-col items-center gap-2 w-full max-w-[418px]'>
          <Pill text='Step 1/3' />
          <div className='flex flex-col gap-3'>
            <h1 className='text-white text-2xl sm:text-[32px] font-medium text-center'>
              Create Your Account
            </h1>
            <p className='text-sm sm:text-base text-text-secondary text-center'>
              Sign up in seconds to unlock your personalized seller dashboard
              and start building your business.
            </p>
          </div>
        </div>
      </div>
      <div className='flex flex-col gap-4 mt-8 w-full'>
        <div className='flex gap-4'>
          <div className='flex-1'>
            <InputText
              label='First Name'
              placeholder='Jhon'
              type='text'
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className='flex-1'>
            <InputText
              label='Last Name'
              placeholder='Cornor'
              type='text'
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        <InputText
          label='Email Address'
          placeholder='johncornor@mail.com'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputText
          label='Password'
          placeholder='Enter your password'
          type='password'
          showPasswordToggle
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className='flex items-start gap-2'>
          <div className='mt-0.5'>
            <Checkbox checked={isChecked} onChange={setIsChecked} label='' />
          </div>
          <p className='text-xs text-text-secondary leading-relaxed'>
            by signing up you agree with our{" "}
            <a
              href='#'
              className='text-white underline hover:text-blue-300 transition-colors'
            >
              term & condition
            </a>{" "}
            and{" "}
            <a
              href='#'
              className='text-white underline hover:text-blue-300 transition-colors'
            >
              privacy policy
            </a>
          </p>
        </div>

        <div className='flex justify-between gap-4 mt-6 w-full'>
          <Link href='/auth/login'>
            <Button width='fit' variant='secondary'>
              Back
            </Button>
          </Link>
          <Link href='/auth/signup/workspace'>
            <Button width='fit'>Next</Button>
          </Link>
        </div>

        <div className='text-center mt-4'>
          <p className='text-sm text-text-secondary'>
            Already have an account?{" "}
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

export default SignupPage;
