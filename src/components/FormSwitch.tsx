export function FormSwitch({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onToggle(checked: boolean): void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-[#333]">{label}</p>
        {description && (
          <p className="mt-1 text-xs leading-5 text-[#85859d]">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onToggle(!checked)}
        className={`relative h-[31px] w-[51px] shrink-0 cursor-pointer rounded-full transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          checked ? "bg-[#34c759]" : "bg-[#e5e5ea]"
        }`}
      >
        <span
          className={`absolute top-[2px] h-[27px] w-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15),0_1px_1px_rgba(0,0,0,0.16)] transition-[left,width] duration-[350ms] ease-[cubic-bezier(0.34,1.35,0.64,1)] ${
            checked ? "left-[22px]" : "left-[2px]"
          }`}
        />
      </button>
    </div>
  );
}
