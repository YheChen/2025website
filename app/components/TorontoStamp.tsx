// A Toronto postmark for the portrait, drawn around the CN Tower and SkyDome.
export default function TorontoStamp() {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label="Toronto, Canada"
      className="postmark"
    >
      <defs>
        <path id="stamp-top" d="M 18,60 a42,42 0 0,1 84,0" />
        <path id="stamp-base" d="M 9,60 a51,51 0 0,0 102,0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="var(--paper)" />
      <g stroke="currentColor" fill="none">
        <circle cx="60" cy="60" r="56" strokeWidth="2" />
        <circle cx="60" cy="60" r="53.5" strokeWidth=".65" />
        <circle cx="60" cy="60" r="37.5" strokeWidth="1.3" />
        <g strokeWidth="1.4" strokeLinejoin="round">
          <path d="M25 72h8V60h5v10m1-4V54h4v11m19 3V57h5v14m1-2V49l4-3 3 3v20m1-7V53h5v10m0 7V60h5v12h8M72 46v23m-32-12v5m4 2v-5h4v7m17-6v5M79 54v8m5 0v5" />
          <path d="M30 78h60m-59-3h58M33 75a12 9 0 0 1 24 0m-22 0a13 11 0 0 1 10-9m-6 9q3-10 7-9m0 0q6 3 6 9" />
          <path d="M53 68l2-16h3l2 23m-5-23-3-2v-2h9v2l-3 2m-2-4V36h1v12m-.5-12V27m-1 16h2m-1 11v16" />
          <path d="M38 81h18m3 0h23m-36 3h22m4 0h4m-24 3h9m5 0h4" />
        </g>
      </g>
      <g
        fill="currentColor"
        textAnchor="middle"
        fontWeight="700"
        fontSize="10.5"
        letterSpacing="3"
      >
        <text>
          <textPath href="#stamp-top" startOffset="50%">
            TORONTO
          </textPath>
        </text>
        <text>
          <textPath href="#stamp-base" startOffset="50%">
            CANADA
          </textPath>
        </text>
        <path d="M14 54l1.6 4.1L20 60l-4.4 1.9L14 66l-1.6-4.1L8 60l4.4-1.9zM106 54l1.6 4.1L112 60l-4.4 1.9L106 66l-1.6-4.1L100 60l4.4-1.9z" />
      </g>
    </svg>
  );
}
