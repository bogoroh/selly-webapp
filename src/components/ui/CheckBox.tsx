type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  labelClassName?: string;
};

const Checkbox = ({
  checked,
  onChange,
  label,
  labelClassName,
}: CheckboxProps) => {
  return (
    <label className={`inline-flex items-center cursor-pointer`}>
      {/* Hidden native checkbox */}
      <input
        type='checkbox'
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className='hidden peer'
      />

      {/* Checkbox wrapper with gradient border */}
      <div className='relative'>
        {/* Gradient border effect using pseudo-element */}
        <span
          className={`
            w-4 h-4 flex items-center justify-center rounded-[5px] transition-all duration-200
            bg-[linear-gradient(0deg,rgba(255,255,255,0.02),rgba(255,255,255,0.02)),linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0)_100%)]
            backdrop-blur-glass
            relative
            ${checked ? "bg-gradient-to-br from-blue-500 to-purple-500" : ""}
          `}
          style={{
            boxShadow:
              "0px 4px 4px 0px rgba(0, 0, 0, 0.25), inset 0px -4px 14px 0px rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Gradient border using pseudo-element */}
          <span
            className='absolute inset-0 rounded-[5px] pointer-events-none'
            style={{
              padding: "0.8px",
              background:
                "linear-gradient(180.51deg, rgba(255, 255, 255, 0.4) 0.44%, rgba(255, 255, 255, 0) 113.33%)",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />

          {/* Checkmark when checked */}
          {checked && (
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='w-3 h-3 text-white relative z-10'
              viewBox='0 0 20 20'
              fill='currentColor'
            >
              <path
                fillRule='evenodd'
                d='M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414L8.5 11.086l6.543-6.543a1 1 0 011.414 0z'
                clipRule='evenodd'
              />
            </svg>
          )}
        </span>
      </div>

      {/* Label */}
      {label && (
        <span
          className={`ml-2 select-none text-sm text-text-secondary ${labelClassName}`}
        >
          {label}
        </span>
      )}
    </label>
  );
};

export default Checkbox;
