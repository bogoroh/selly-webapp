import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const AuthStepper = () => {
  const pathname = usePathname();
  const steps = [
    {
      label: "Sign up",
      href: "/auth/signup",
    },
    {
      label: "Workspace",
      href: "/auth/signup/workspace",
    },
    {
      label: "Pricing plan",
      href: "/auth/signup/pricing",
    },
  ];

  // Determine step states based on current pathname
  const getStepState = (stepHref: string, index: number) => {
    if (pathname === stepHref) {
      return "current";
    }

    // Check if this step should be completed based on pathname
    if (pathname === "/auth/signup/workspace" && stepHref === "/auth/signup") {
      return "completed";
    }
    if (
      pathname === "/auth/signup/pricing" &&
      (stepHref === "/auth/signup" || stepHref === "/auth/signup/workspace")
    ) {
      return "completed";
    }

    return "pending";
  };

  return (
    <div className='flex items-center justify-center space-x-2 sm:space-x-4 md:space-x-6 px-2 sm:px-0'>
      {steps.map((step, index) => {
        const stepState = getStepState(step.href, index);
        const isCompleted = stepState === "completed";
        const isCurrent = stepState === "current";
        const isPending = stepState === "pending";

        return (
          <React.Fragment key={index}>
            <div className='flex items-center'>
              {/* Step Circle */}
              {isCompleted ? (
                <div className='w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-surface border-[0.5px] border-border backdrop-blur-glass p-[5px] sm:p-[6px] transition-all duration-500 ease-in-out'>
                  <div className='min-w-4 max-w-4 min-h-4 max-h-4 sm:min-w-5 sm:max-w-5 sm:min-h-5 sm:max-h-5 bg-[linear-gradient(92.56deg,#9FD6EF_10.58%,#75C4E8_94.02%)] rounded-full flex items-center justify-center transition-all duration-500 ease-in-out'>
                    <svg
                      className='w-2.5 h-2.5 sm:w-3 sm:h-3 transition-all duration-300 ease-in-out'
                      viewBox='0 0 16 16'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M13.5 4.5L6 12L2.5 8.5'
                        stroke='#161E29'
                        strokeWidth='3'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                  </div>
                </div>
              ) : isCurrent ? (
                <div className='w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-surface border-[0.5px] border-border backdrop-blur-glass p-[5px] sm:p-[6px] transition-all duration-500 ease-in-out'>
                  <div className='min-w-6 max-w-6 min-h-6 max-h-6 sm:min-w-7 sm:max-w-7 sm:min-h-7 sm:max-h-7 bg-[linear-gradient(180deg,rgba(255,255,255,0.36)_0%,rgba(255,255,255,0.18)_100%)] backdrop-blur-glass rounded-full flex items-center justify-center transition-all duration-500 ease-in-out'>
                    <span className='text-white text-xs sm:text-base font-medium leading-[140%] text-center transition-all duration-300 ease-in-out'>
                      {index + 1}
                    </span>
                  </div>
                </div>
              ) : (
                <div className='w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-surface-lighter border-[0.5px] border-border backdrop-blur-glass transition-all duration-500 ease-in-out'>
                  <span className='text-text-tertiary text-xs sm:text-base font-medium leading-[140%] text-center transition-all duration-300 ease-in-out'>
                    {index + 1}
                  </span>
                </div>
              )}

              {/* Step Label */}
              <span
                className={`
                ml-1.5 sm:ml-2 md:ml-3 text-xs sm:text-sm font-normal transition-all duration-500 ease-in-out
                ${
                  isCompleted || isCurrent ? "text-white" : "text-text-tertiary"
                }
              `}
              >
                {step.label}
              </span>
            </div>

            {/* Separator Arrow */}
            {index < steps.length - 1 && (
              <div className='flex items-center'>
                <ChevronRight
                  className='w-3 h-3 sm:w-4 sm:h-4 transition-colors duration-500 ease-in-out'
                  style={{
                    color: stepState === "completed" ? "#7CC6E8" : "#6B7280",
                  }}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
