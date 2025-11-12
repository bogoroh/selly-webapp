"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";

// Types for better type safety
export interface DropdownItem {
  id: string | number;
  label?: string;
  icon?: React.ComponentType<{ className?: string }> | React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  href?: string;
  divider?: boolean;
  borderBottom?: boolean; // Show border below this item
  submenu?: DropdownItem[]; // Support for nested submenus
  badge?: string; // Support for badges like notification counts
  variant?: "default" | "destructive"; // Support for destructive actions (red styling)
}

export interface DropdownProps {
  children?: React.ReactNode;
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  trigger?: React.ReactNode;
  items?: DropdownItem[];
  placement?: "bottom-start" | "bottom-end" | "top-start" | "top-end";
  offset?: number;
  closeOnSelect?: boolean;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  maxHeight?: string;
  width?: string;
  zIndex?: number;
  animation?: boolean;
  disabled?: boolean;
  showSubmenuOnHover?: boolean; // Show submenu on hover instead of click
}

const Dropdown = ({
  children,
  className = "",
  isOpen = false,
  onClose,
  onOpen,
  trigger,
  items = [],
  placement = "bottom-start",
  offset = 8,
  closeOnSelect = true,
  closeOnOutsideClick = true,
  closeOnEscape = true,
  maxHeight = "300px",
  width = "auto",
  zIndex = 50,
  animation = true,
  disabled = false,
  showSubmenuOnHover = false,
}: DropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isPositioned, setIsPositioned] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<string | number>(-1);
  const [openSubmenuId, setOpenSubmenuId] = useState<string | number | null>(
    null
  );
  const [submenuPosition, setSubmenuPosition] = useState<{
    [key: string | number]: {
      top: number;
      left: number;
      placement: "left" | "right";
    };
  }>({});

  // Calculate dropdown position with smart viewport detection
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight,
    };

    // Default width estimation if dropdown isn't rendered yet
    const estimatedWidth = width === "auto" ? 200 : parseInt(width) || 200;
    const estimatedHeight = 300; // Default height estimation
    const padding = 16; // Safe padding from viewport edges

    let top = 0;
    let left = 0;

    // Calculate initial position based on placement (always start from bottom)
    top = triggerRect.bottom + offset;

    // Determine horizontal position based on placement
    if (placement === "bottom-end" || placement === "top-end") {
      left = triggerRect.right - estimatedWidth;
    } else {
      left = triggerRect.left;
    }

    // Smart horizontal positioning
    if (left + estimatedWidth > viewport.width - padding) {
      // Would go off right edge, align to right of trigger
      left = triggerRect.right - estimatedWidth;
    }
    if (left < padding) {
      // Would go off left edge, align to left of trigger
      left = triggerRect.left;
    }
    // Final check - ensure it doesn't overflow
    left = Math.max(
      padding,
      Math.min(left, viewport.width - estimatedWidth - padding)
    );

    // Smart vertical positioning - check if it would overflow bottom
    if (top + estimatedHeight > viewport.height - padding) {
      // Not enough space below, try positioning above
      const spaceAbove = triggerRect.top - padding;
      const spaceBelow = viewport.height - triggerRect.bottom - padding;

      if (spaceAbove > spaceBelow && spaceAbove >= estimatedHeight) {
        // More space above and it fits, position above the trigger
        top = triggerRect.top - estimatedHeight - offset;
      } else if (spaceAbove > spaceBelow) {
        // More space above but doesn't fully fit, align to top with padding
        top = padding;
      } else {
        // More space below, align so bottom doesn't overflow
        top = Math.max(padding, viewport.height - estimatedHeight - padding);
      }
    } else if (top < padding) {
      // Would go off top edge
      top = padding;
    }

    setPosition({ top, left });
  }, [placement, offset, width]);

  // Calculate submenu position with smart viewport detection
  const calculateSubmenuPosition = useCallback(
    (itemId: string | number, itemElement: HTMLElement | null) => {
      // Enhanced null checks
      if (!dropdownRef.current || !isOpen || !itemElement) return;

      // Prevent calculation if already exists and submenu is still open
      if (submenuPosition[itemId] && openSubmenuId === itemId) return;

      // Additional safety check - ensure elements are still in DOM
      if (
        !document.contains(itemElement) ||
        !document.contains(dropdownRef.current)
      )
        return;

      try {
        const itemRect = itemElement.getBoundingClientRect();
        const dropdownRect = dropdownRef.current.getBoundingClientRect();
        const viewport = {
          width: window.innerWidth,
          height: window.innerHeight,
        };

        const submenuWidth = 160; // min-width from CSS
        const padding = 16;

        let left = 0;
        let top = itemRect.top - dropdownRect.top; // Relative to dropdown
        let placement: "left" | "right" = "left";

        // Try positioning to the left first (default)
        left = dropdownRect.left - submenuWidth - 8; // 8px gap

        // Check if submenu would go off the left edge
        if (left < padding) {
          // Position to the right instead
          left = dropdownRect.right + 8;
          placement = "right";

          // Check if it would go off the right edge
          if (left + submenuWidth > viewport.width - padding) {
            // If both sides don't fit, prefer left and allow some overflow
            left = Math.max(padding, dropdownRect.left - submenuWidth - 8);
            placement = "left";
          }
        }

        setSubmenuPosition((prev) => {
          // Only update if the position has actually changed
          const existing = prev[itemId];
          if (
            existing &&
            existing.top === top &&
            existing.left === left &&
            existing.placement === placement
          ) {
            return prev;
          }
          return {
            ...prev,
            [itemId]: { top, left, placement },
          };
        });
      } catch (error) {
        // Silently handle getBoundingClientRect errors
        console.warn("Error calculating submenu position:", error);
        return;
      }
    },
    [isOpen, submenuPosition, openSubmenuId]
  );

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!isOpen || disabled) return;

      const enabledItems = items.filter(
        (item) => !item.disabled && !item.divider
      );
      const currentIndex = enabledItems.findIndex(
        (item) => item.id === focusedIndex
      );

      switch (event.key) {
        case "Escape":
          if (closeOnEscape) {
            if (openSubmenuId) {
              setOpenSubmenuId(null);
            } else {
              onClose?.();
            }
          }
          break;
        case "ArrowDown":
          event.preventDefault();
          const nextIndex =
            currentIndex < enabledItems.length - 1 ? currentIndex + 1 : 0;
          setFocusedIndex(enabledItems[nextIndex]?.id || -1);
          break;
        case "ArrowUp":
          event.preventDefault();
          const prevIndex =
            currentIndex > 0 ? currentIndex - 1 : enabledItems.length - 1;
          setFocusedIndex(enabledItems[prevIndex]?.id || -1);
          break;
        case "ArrowRight":
          event.preventDefault();
          const focusedItem = enabledItems[currentIndex];
          if (focusedItem?.submenu) {
            setOpenSubmenuId(focusedItem.id);
            // Calculate position for keyboard navigation
            const buttonElement = document.querySelector(
              `[data-item-id="${focusedItem.id}"]`
            ) as HTMLElement | null;
            if (buttonElement && !submenuPosition[focusedItem.id]) {
              setTimeout(() => {
                calculateSubmenuPosition(focusedItem.id, buttonElement);
              }, 0);
            }
          }
          break;
        case "ArrowLeft":
          event.preventDefault();
          if (openSubmenuId) {
            setOpenSubmenuId(null);
          }
          break;
        case "Enter":
        case " ":
          event.preventDefault();
          const focusedItemForAction = enabledItems[currentIndex];
          if (focusedItemForAction) {
            if (focusedItemForAction.submenu) {
              setOpenSubmenuId(focusedItemForAction.id);
            } else {
              focusedItemForAction.onClick?.();
              if (closeOnSelect) {
                onClose?.();
              }
            }
          }
          break;
        case "Tab":
          if (closeOnEscape) {
            onClose?.();
          }
          break;
      }
    },
    [
      isOpen,
      disabled,
      items,
      focusedIndex,
      closeOnEscape,
      closeOnSelect,
      onClose,
      openSubmenuId,
    ]
  );

  // Handle outside click
  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      const target = event.target as Node;

      // Check if click is outside dropdown and trigger
      const isOutsideDropdown =
        dropdownRef.current && !dropdownRef.current.contains(target);
      const isOutsideTrigger =
        triggerRef.current && !triggerRef.current.contains(target);

      // Check if click is outside any portal-rendered submenu
      const submenuElements = document.querySelectorAll("[data-submenu]");
      const isOutsideAllSubmenus = Array.from(submenuElements).every(
        (submenu) => !submenu.contains(target)
      );

      // Debug logging to understand click behavior
      console.log("Outside click debug:", {
        isOutsideDropdown,
        isOutsideTrigger,
        isOutsideAllSubmenus,
        submenuCount: submenuElements.length,
        openSubmenuId,
        targetElement: target,
      });

      if (isOutsideDropdown && isOutsideTrigger && isOutsideAllSubmenus) {
        // Close everything if clicking completely outside
        if (closeOnOutsideClick && onClose) {
          setOpenSubmenuId(null); // Close submenu first
          onClose(); // Then close dropdown
        }
      } else if (isOutsideDropdown && !isOutsideAllSubmenus) {
        // Clicked on submenu but outside main dropdown - keep both open
        return;
      } else if (!isOutsideDropdown && isOutsideAllSubmenus && openSubmenuId) {
        // Clicked inside main dropdown but outside submenu - close submenu only
        setOpenSubmenuId(null);
      }
    },
    [closeOnOutsideClick, onClose, openSubmenuId]
  );

  // Clean up submenu position when submenu closes
  useEffect(() => {
    if (!openSubmenuId) {
      // Clear all submenu positions when no submenu is open
      setSubmenuPosition({});
    }
  }, [openSubmenuId]);

  // Effects
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setIsPositioned(false); // Reset positioning state
      // Use setTimeout to ensure DOM is updated before calculating position
      setTimeout(() => {
        calculatePosition();
      }, 0);

      // Fallback to show dropdown if positioning takes too long
      const fallbackTimer = setTimeout(() => {
        if (!isPositioned) {
          console.warn("Dropdown positioning timeout, showing with fallback");
          setIsPositioned(true);
        }
      }, 100);

      document.addEventListener("keydown", handleKeyDown);
      if (closeOnOutsideClick) {
        document.addEventListener("mousedown", handleClickOutside);
      }

      return () => {
        clearTimeout(fallbackTimer);
      };
    } else {
      setIsVisible(false);
      setIsPositioned(false);
      setFocusedIndex(-1);
      setOpenSubmenuId(null);
      setSubmenuPosition({}); // Clear submenu positions
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [
    isOpen,
    handleKeyDown,
    handleClickOutside,
    calculatePosition,
    closeOnOutsideClick,
  ]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (isOpen) {
        calculatePosition();
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleResize);
    };
  }, [isOpen, calculatePosition]);

  // Handle trigger click
  const handleTriggerClick = () => {
    if (disabled) return;

    if (isOpen) {
      onClose?.();
    } else {
      onOpen?.();
    }
  };

  // Render submenu content
  const renderSubmenu = (item: DropdownItem) => {
    if (!item.submenu || !item.submenu.length) return null;

    const submenuPos = submenuPosition[item.id];
    const isPortalSubmenu = submenuPos && submenuPos.placement;

    const submenuContent = (
      <div
        data-submenu
        className='bg-background-dropdown border-[1.11px] border-border-dropdown rounded-[8px] shadow-dropdown min-w-[160px]'
        style={{
          position: isPortalSubmenu ? "fixed" : "absolute",
          ...(isPortalSubmenu
            ? {
                top: submenuPos.top + position.top,
                left: submenuPos.left,
              }
            : {
                right: "100%",
                top: 0,
                marginRight: "8px",
              }),
          zIndex: 99999,
        }}
      >
        <div className='p-[2px] overflow-visible'>
          {item.submenu.map((subItem, subIndex) => {
            if (subItem.divider) {
              return (
                <div
                  key={`sub-divider-${subIndex}`}
                  className='h-px bg-border my-2'
                />
              );
            }

            const SubIconComponent = subItem.icon;
            const isSubDisabled = subItem.disabled;
            const isSubDestructive = subItem.variant === "destructive";

            const subItemContent = (
              <div
                className={`
                  w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors
                  ${
                    isSubDisabled
                      ? "text-soft400 cursor-default"
                      : "hover:bg-background-light cursor-pointer"
                  }
                  ${isSubDestructive ? "text-error" : "text-text-primary"}
                `}
                style={{
                  marginBottom:
                    subIndex === (item.submenu?.length || 0) - 1 ? "0" : "0", // Ensure last submenu item has proper spacing
                }}
              >
                {SubIconComponent &&
                  !isSubDisabled &&
                  (typeof SubIconComponent === "function" ? (
                    <SubIconComponent
                      className={`w-4 h-4 flex-shrink-0 ${
                        isSubDestructive ? "text-error" : ""
                      }`}
                    />
                  ) : React.isValidElement(SubIconComponent) ? (
                    SubIconComponent
                  ) : null)}
                <span
                  className={`flex-1 font-normal ${
                    isSubDisabled ? "text-[12px]" : "text-[14px]"
                  } ${isSubDestructive ? "text-error" : ""}`}
                >
                  {subItem.label}
                </span>
                {subItem.badge && (
                  <span className='bg-primary text-white text-xs px-2 py-1 rounded-full'>
                    {subItem.badge}
                  </span>
                )}
              </div>
            );

            if (subItem.href && !isSubDisabled) {
              return (
                <div key={subItem.id}>
                  <a
                    href={subItem.href}
                    className='block'
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      subItem.onClick?.();
                      // Close submenu after clicking submenu item
                      setOpenSubmenuId(null);
                    }}
                  >
                    {subItemContent}
                  </a>
                  {subItem.borderBottom && (
                    <div className='h-px bg-border my-2' />
                  )}
                </div>
              );
            }

            return (
              <div key={subItem.id}>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    if (!isSubDisabled) {
                      subItem.onClick?.();
                      // Close submenu after clicking submenu item
                      setOpenSubmenuId(null);
                    }
                  }}
                  disabled={isSubDisabled}
                  className='w-full block'
                >
                  {subItemContent}
                </button>
                {subItem.borderBottom && (
                  <div className='h-px bg-border my-2' />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );

    // Use portal rendering for better positioning when needed
    return isPortalSubmenu && typeof window !== "undefined"
      ? createPortal(submenuContent, document.body)
      : submenuContent;
  };

  // Render dropdown items
  const renderItems = () => {
    if (!items.length) return children;

    return (
      <div className='p-[2px] overflow-visible'>
        {items.map((item, index) => {
          if (item.divider) {
            return (
              <div key={`divider-${index}`} className='h-px bg-border my-2' />
            );
          }

          const IconComponent = item.icon;
          const isFocused = focusedIndex === item.id;
          const isDisabled = item.disabled;
          const hasSubmenu = item.submenu && item.submenu.length > 0;
          const isSubmenuOpen = openSubmenuId === item.id;
          const isDestructive = item.variant === "destructive";

          const itemContent = (
            <div
              className={`
                w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors relative
                ${isFocused ? "bg-background-light" : ""}
                ${
                  isDisabled
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-background-light cursor-pointer"
                }
                ${isDestructive ? "text-error" : "text-text-primary"}
              `}
              style={{
                marginBottom: index === items.length - 1 ? "0" : "0", // Ensure last item has proper spacing
              }}
            >
              {IconComponent &&
                (typeof IconComponent === "function" ? (
                  <IconComponent
                    className={`w-4 h-4 flex-shrink-0 ${
                      isDestructive ? "text-error" : ""
                    }`}
                  />
                ) : React.isValidElement(IconComponent) ? (
                  IconComponent
                ) : null)}
              <span
                className={`text-[14px] font-normal flex-1 ${
                  isDestructive ? "text-error" : ""
                }`}
              >
                {item.label}
              </span>
              {item.badge && (
                <span className='bg-primary text-white text-xs px-2 py-1 rounded-full'>
                  {item.badge}
                </span>
              )}
              {hasSubmenu && (
                <span className='text-text-tertiary text-xs'>›</span>
              )}
            </div>
          );

          if (item.href && !isDisabled) {
            return (
              <a
                key={item.id}
                href={item.href}
                className='block'
                onClick={() => {
                  item.onClick?.();
                  if (closeOnSelect) {
                    onClose?.();
                  }
                }}
              >
                {itemContent}
              </a>
            );
          }

          return (
            <div key={item.id} className='relative group'>
              <button
                data-item-id={item.id}
                ref={(el) => {
                  if (
                    el &&
                    hasSubmenu &&
                    isSubmenuOpen &&
                    !submenuPosition[item.id]
                  ) {
                    // Only calculate position if not already calculated
                    setTimeout(() => {
                      // Additional safety check before calculation
                      if (el && document.contains(el)) {
                        calculateSubmenuPosition(item.id, el);
                      }
                    }, 0);
                  }
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();

                  if (!isDisabled) {
                    if (hasSubmenu) {
                      // Toggle submenu without closing dropdown
                      const newSubmenuState = isSubmenuOpen ? null : item.id;
                      setOpenSubmenuId(newSubmenuState);

                      // Calculate position when opening submenu
                      if (
                        newSubmenuState === item.id &&
                        !submenuPosition[item.id]
                      ) {
                        setTimeout(() => {
                          // Additional safety check before calculation
                          const target = e.currentTarget;
                          if (target && document.contains(target)) {
                            calculateSubmenuPosition(item.id, target);
                          }
                        }, 0);
                      }
                    } else {
                      // Regular item click - execute action and potentially close dropdown
                      item.onClick?.();
                      if (closeOnSelect) {
                        onClose?.();
                      }
                    }
                  }
                }}
                disabled={isDisabled}
                className='w-full block'
              >
                {itemContent}
              </button>

              {/* Render submenu */}
              {hasSubmenu && isSubmenuOpen && renderSubmenu(item)}

              {/* Conditional border below item */}
              {item.borderBottom && <div className='h-px bg-border my-2' />}
            </div>
          );
        })}
      </div>
    );
  };

  // Ref callback to recalculate position when dropdown is mounted
  const dropdownRefCallback = useCallback(
    (node: HTMLDivElement | null) => {
      if (dropdownRef.current !== node) {
        (dropdownRef as React.MutableRefObject<HTMLDivElement | null>).current =
          node;
      }
      if (node && isOpen) {
        // Recalculate position with actual dimensions after dropdown is mounted
        setTimeout(() => {
          if (triggerRef.current && dropdownRef.current) {
            const triggerRect = triggerRef.current.getBoundingClientRect();
            const dropdownRect = dropdownRef.current.getBoundingClientRect();
            const viewport = {
              width: window.innerWidth,
              height: window.innerHeight,
            };
            const padding = 16;

            let top = triggerRect.bottom + offset;
            let left = position.left;

            // Adjust horizontal position with real dimensions
            if (left + dropdownRect.width > viewport.width - padding) {
              left = triggerRect.right - dropdownRect.width;
            }
            if (left < padding) {
              left = triggerRect.left;
            }
            // Final horizontal check
            left = Math.max(
              padding,
              Math.min(left, viewport.width - dropdownRect.width - padding)
            );

            // Adjust vertical position with real dimensions
            if (top + dropdownRect.height > viewport.height - padding) {
              const spaceAbove = triggerRect.top - padding;
              const spaceBelow = viewport.height - triggerRect.bottom - padding;

              if (
                spaceAbove > spaceBelow &&
                spaceAbove >= dropdownRect.height
              ) {
                // Position above the trigger
                top = triggerRect.top - dropdownRect.height - offset;
              } else if (spaceAbove > spaceBelow) {
                // Align to top with padding
                top = padding;
              } else {
                // Align so bottom doesn't overflow
                top = Math.max(
                  padding,
                  viewport.height - dropdownRect.height - padding
                );
              }
            } else if (top < padding) {
              top = padding;
            }

            setPosition({ top, left });
            setIsPositioned(true); // Mark as positioned after final calculation
          }
        }, 0);
      }
    },
    [isOpen, position.top, position.left, offset]
  );

  // Don't render if not open
  if (!isOpen) {
    return trigger ? (
      <div
        ref={triggerRef}
        onClick={handleTriggerClick}
        data-dropdown-trigger
        className='inline-block'
      >
        {trigger}
      </div>
    ) : null;
  }

  console.log("Dropdown render debug:", {
    isOpen,
    isVisible,
    isPositioned,
    position,
    itemsLength: items.length,
  });

  const dropdownContent = (
    <div
      ref={dropdownRefCallback}
      data-dropdown-content
      className={`
        bg-background-dropdown
        border-[1.11px] border-border-dropdown
        rounded-[8px]
        shadow-dropdown
        transition-opacity duration-150
        ${
          animation && isPositioned
            ? "animate-in fade-in-0 zoom-in-95 duration-200"
            : ""
        }
        ${className}
      `}
      style={{
        position: "fixed",
        top: position.top,
        left: position.left,
        width: width === "auto" ? "max-content" : width,
        maxHeight,
        zIndex,
        minWidth: "120px",
        overflow: "visible", // Allow submenus to show
        overflowY: "visible", // Allow submenus to extend vertically
        opacity: isPositioned ? 1 : 0.95, // Show with slight transparency if not positioned
        pointerEvents: "auto", // Always allow interactions
      }}
      role='menu'
      aria-orientation='vertical'
    >
      {renderItems()}
    </div>
  );

  return (
    <>
      {trigger && (
        <div
          ref={triggerRef}
          onClick={handleTriggerClick}
          data-dropdown-trigger
          className='inline-block'
        >
          {trigger}
        </div>
      )}
      {typeof window !== "undefined" &&
        createPortal(dropdownContent, document.body)}
    </>
  );
};

export default Dropdown;
