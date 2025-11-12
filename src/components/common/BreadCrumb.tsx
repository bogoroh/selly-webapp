import { ArrowLeftIcon, ChevronRightIcon } from "@/icons";
import React from "react";

const BreadCrumb = () => {
  return (
    <div>
      <ArrowLeftIcon size={16} color='#525866' />
      <p className='text-base font-normal text-soft400'>Transactions</p>
      <ChevronRightIcon size={16} color='#868C98' />
      <p className='text-base font-normal text-text-primary'>Add New</p>
    </div>
  );
};

export default BreadCrumb;
