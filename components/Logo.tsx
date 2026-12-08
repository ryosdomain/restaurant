export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <button
      className="flex items-center gap-3"
      
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-full border ${dark ? "border-white/25" : "border-[#1e3327]/20"}`}
      >
        <span
          className={`h-4 w-4 rotate-45 rounded-tl-full rounded-br-full ${dark ? "bg-[#dca861]" : "bg-[#b96b3c]"}`}
        />
      </span>
      <span className="font-display text-2xl tracking-[.08em]">EMBER</span>
    </button>
  );
}