"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import BillingToggle from "@/app/auth/signup/pricing/_components/BillingToggle";
import PricingCard from "@/app/auth/signup/pricing/_components/PricingCard";
import Badge from "@/app/auth/signup/pricing/_components/Badge";
import GradientWrapper from "@/components/ui/GradientWrapper";
import { billingOptions, pricingPlans } from "./const";

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );

  const renderPricingCard = (
    plan: typeof pricingPlans.free | typeof pricingPlans.pro
  ) => {
    const price = plan.pricing[billingCycle];
    const isPaid = plan.variant === "paid";
    const badgeText = plan.badge ? plan.badge[billingCycle] : null;

    return (
      <PricingCard variant={plan.variant}>
        <div className='flex flex-col gap-6'>
          {/* top section */}
          <div className='flex flex-col gap-4'>
            <div className='flex items-center justify-between'>
              <h2 className='text-white text-sm font-medium'>{plan.title}</h2>
              {badgeText && (
                <Badge text={badgeText} className='leading-[20px] !py-0' />
              )}
            </div>

            <div className='flex items-center gap-2'>
              <p className='text-white text-2xl font-medium'>${price}</p>
              <p className='text-text-secondary text-sm font-normal'>
                / {billingCycle === "yearly" ? "year" : "month"}
              </p>
            </div>

            <p className='text-text-secondary text-xs font-normal'>
              {plan.description}
            </p>

            {isPaid ? (
              <GradientWrapper>
                <Button width='full' variant='primary' className='text-[14px]'>
                  {plan.buttonText}
                </Button>
              </GradientWrapper>
            ) : (
              <Button width='full' variant='secondary' className='text-[14px]'>
                {plan.buttonText}
              </Button>
            )}
          </div>

          {/* divider */}
          <div className='flex flex-col gap-3'>
            <div className='flex items-center gap-3'>
              <div className='flex-1 h-[1px] bg-border' />
              <p className='whitespace-nowrap text-text-secondary text-xs font-normal text-center'>
                Features will you get
              </p>
              <div className='flex-1 h-[1px] bg-border' />
            </div>

            {/* features bottom section */}
            <ul className='flex flex-col gap-[17px] text-text-secondary text-sm'>
              {plan.features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <li key={index} className='flex items-center gap-2'>
                    <IconComponent className='w-4 h-4' />
                    <span className='text-xs font-normal'>{feature.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </PricingCard>
    );
  };

  return (
    <div className='w-full max-w-full px-4 sm:px-0 flex flex-col items-center justify-center'>
      <div className='flex flex-col items-center gap-2 w-full max-w-fit'>
        <Pill text='Step 3/3' />
        <h1 className='text-white text-2xl sm:text-[32px] font-medium text-center'>
          Select the Plan That Fits You
        </h1>
      </div>

      {/* Billing Toggle */}
      <div className='mt-6 mb-8 flex justify-center'>
        <BillingToggle
          options={billingOptions}
          selectedValue={billingCycle}
          onChange={(value) => setBillingCycle(value as "monthly" | "yearly")}
          className='w-fit'
        />
      </div>

      <div className='flex flex-col gap-4 w-full'>
        <div className='flex gap-4 max-sm:max-w-full max-w-[70%] mx-auto max-sm:flex-col'>
          {/* Free Plan */}
          {renderPricingCard(pricingPlans.free)}

          {/* Pro Plan */}
          {renderPricingCard(pricingPlans.pro)}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
