export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Anchor and Vine Logo"
    >
      <circle cx="40" cy="40" r="38" fill="#fae8ed" stroke="#e27d95" strokeWidth="1.5" />
      <line x1="40" y1="28" x2="40" y2="58" stroke="#be3d5d" strokeWidth="2" strokeLinecap="round" />
      <line x1="28" y1="52" x2="52" y2="52" stroke="#be3d5d" strokeWidth="2" strokeLinecap="round" />
      <path d="M34 52 C34 58 46 58 46 52" stroke="#be3d5d" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="23" r="4" stroke="#be3d5d" strokeWidth="2" fill="#fdf5f7" />
      <path d="M40 27 L40 28" stroke="#be3d5d" strokeWidth="2" strokeLinecap="round" />
      <path d="M28 39 C26 36 24 33 28 30 C32 27 34 31 34 33 C34 35 32 37 30 38 C28 39 28 39 28 39Z" fill="#e27d95" opacity="0.7" />
      <path d="M52 39 C54 36 56 33 52 30 C48 27 46 31 46 33 C46 35 48 37 50 38 C52 39 52 39 52 39Z" fill="#e27d95" opacity="0.7" />
      <circle cx="28" cy="36" r="3.5" fill="#eda9b9" stroke="#d45a76" strokeWidth="1" />
      <circle cx="52" cy="36" r="3.5" fill="#eda9b9" stroke="#d45a76" strokeWidth="1" />
      <circle cx="40" cy="42" r="4" fill="#d45a76" stroke="#be3d5d" strokeWidth="1" />
      <path d="M37 42 C37 40 40 38 40 38 C40 38 43 40 43 42 C43 44 41 45.5 40 45.5 C39 45.5 37 44 37 42Z" fill="#e27d95" opacity="0.6" />
    </svg>
  );
}
