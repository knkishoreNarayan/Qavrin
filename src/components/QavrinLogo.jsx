export function QavrinLogo({ variant = 'default', size = 24 }) {
  const primaryArm = variant === 'beige' ? '#D8D1C5' : variant === 'light' ? '#F7F7F5' : '#1C1B19';
  const accentArm = variant === 'beige' ? '#D8D1C5' : '#F15A24';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M53.1357 131.756H136.926L111.373 88.3753L139.303 71.736L165.213 115.711L135.619 164.441H53.1357V131.756Z"
        fill={primaryArm}
      />
      <path
        d="M167.709 115.711L209.783 44.4L237.475 60.0884L195.877 131.756H246.864V164.44H196.233L167.709 115.711Z"
        fill={accentArm}
      />
      <path
        d="M138.709 167.768H194.332L236.405 239.912L207.881 255.6L166.045 183.695L140.373 228.145L113.037 212.338L138.709 167.768Z"
        fill={primaryArm}
      />
    </svg>
  );
}
