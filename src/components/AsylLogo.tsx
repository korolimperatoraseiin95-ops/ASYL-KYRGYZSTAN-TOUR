/** Company logo (globe and plane). The file lives in public/ and doubles as the favicon. */
export function AsylLogo({className = 'w-11 h-11'}: {className?: string}) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo.svg`}
      alt=""
      width={152}
      height={152}
      className={`rounded-full ${className}`}
    />
  );
}
