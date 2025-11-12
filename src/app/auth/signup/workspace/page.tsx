"use client";

import React, { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import InputText from "@/components/ui/InputText";
import { Pill } from "@/components/ui/Pill";

const WorkspacePage = () => {
  const [workspaceName, setWorkspaceName] = useState("");

  return (
    <div className='w-full max-w-[580px] px-4 sm:px-0 flex flex-col items-center justify-center'>
      <div className='flex flex-col gap-2 w-full items-center'>
        <Pill text='Step 2/3' />
        <div className='flex flex-col gap-3'>
          <h1 className='text-white text-2xl sm:text-[32px] font-normal text-center'>
            Build Your First Workspace{" "}
          </h1>
          <p className='text-sm sm:text-base text-text-secondary text-center'>
            Create a workspace, name your brand, and choose how you want to
            manage your listings, tracking, and team access.
          </p>
        </div>
      </div>

      <div className='flex flex-col gap-4 mt-8 w-full'>
        <InputText
          label='Company Name'
          placeholder='input your company name'
          type='text'
          value={workspaceName}
          onChange={(e) => setWorkspaceName(e.target.value)}
        />

        <div className='flex justify-between gap-4 mt-6 w-full'>
          <Link href='/auth/signup'>
            <Button width='fit' variant='secondary'>
              Back
            </Button>
          </Link>
          <Link href='/auth/signup/pricing'>
            <Button width='fit'>Next</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WorkspacePage;
