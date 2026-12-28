import type { SVGProps } from 'react';

interface WordmarkProps extends SVGProps<SVGSVGElement> {
  animate?: boolean;
}

/**
 * 40x42 editorial "V" monogram used in the floating header.
 */
export function PeriyarMark({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 42"
      width={40}
      height={42}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Varnam"
      className={className}
      {...props}
    >
      <path
        d="M5.2 7.2C4.7 6 5.4 5 6.8 5H13.4C14.6 5 15.4 5.7 15.8 6.8L21.3 25.8L27.7 6.8C28.1 5.7 28.9 5 30.1 5H33.8C35.1 5 35.8 6 35.3 7.2L23.5 36.2C23.1 37.3 22.2 38 21 38H18.4C17.2 38 16.3 37.3 15.9 36.2L5.2 7.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * 1354x360 bold editorial wordmark for "Varnam" used in Hero and Footer.
 */
export function PeriyarScript({
  animate = false,
  className = '',
  ...props
}: WordmarkProps) {
  return (
    <svg
      viewBox="0 0 1354 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Varnam"
      className={`${animate ? 'anim-ink ' : ''}${className}`}
      {...props}
    >
      <text
        x="18"
        y="272"
        fill="currentColor"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="308"
        letterSpacing="-12"
      >
        Varnam
      </text>
      <path
        d="M1112 246C1184 192 1258 122 1322 44"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.92"
      />
    </svg>
  );
}

/**
 * 467x480 crimson "V" emblem for the pre-footer dark card (.fcd).
 */
export function PeriyarEmblem({
  animate = false,
  className = '',
  ...props
}: WordmarkProps) {
  return (
    <svg
      viewBox="0 0 467 480"
      width={467}
      height={480}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${animate ? 'anim-bmk ' : ''}${className}`}
      {...props}
    >
      <path
        d="M52 74C46 58 55 44 73 44H152C167 44 178 53 183 68L249 294L326 68C331 53 342 44 357 44H402C419 44 428 58 421 74L279 418C273 432 262 440 247 440H214C199 440 188 432 182 418L52 74Z"
        fill="currentColor"
      />
    </svg>
  );
}
