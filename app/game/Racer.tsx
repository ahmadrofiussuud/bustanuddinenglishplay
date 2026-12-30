export function Racer({
  red = false,
  boat = false,
  preview = false,
}: {
  red?: boolean;
  boat?: boolean;
  preview?: boolean;
}) {
  const color = red ? "#fb5056" : "#2784fa",
    fur = red ? "#fffaf4" : "#ffb340",
    ink = "#492b32";
  return (
    <svg aria-hidden viewBox={preview ? "-20 -30 340 390" : "0 0 300 340"} className="racer">
      <ellipse
        cx="150"
        cy="322"
        rx="102"
        ry="12"
        fill="#673611"
        opacity=".18"
      />
      <g
        className="hop"
        stroke={ink}
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path fill={color} d="M77 258Q75 161 150 162T223 258Z" />
        <g fill={fur}>
          {red ? (
            <>
              <path d="M88 107C-1-4 110-50 132 102M164 103C169-36 278 0 204 113" />
              <path
                stroke="#ffa4aa"
                strokeWidth="15"
                d="M103 81L84 41M188 82L211 40"
              />
            </>
          ) : (
            <path d="M53 124L60 40Q63 29 78 35L132 72H172L226 34Q239 30 240 47L246 130" />
          )}
          <path d="M45 138C45 37 255 37 255 138C265 239 35 239 45 138" />
          <circle cx="68" cy="224" r="23" />
          <circle cx="232" cy="224" r="23" />
        </g>
        <ellipse
          fill="#fff8e8"
          stroke="none"
          cx="150"
          cy="171"
          rx="60"
          ry="34"
        />
        <path
          fill={color}
          d="M46 115Q40 94 57 89Q153 57 243 89Q257 96 254 115Q150 93 46 115Z"
        />
        <path stroke="white" strokeWidth="6" d="M55 101Q150 75 245 101" />
        {[105, 195].map((x) => (
          <g key={x} stroke="none">
            <ellipse cx={x} cy="140" rx="12" ry="17" fill={ink} />
            <circle cx={x - 3} cy="134" r="5" fill="white" />
            <ellipse
              cx={x === 105 ? 79 : 221}
              cy="164"
              rx="15"
              ry="8"
              fill="#ff9487"
            />
          </g>
        ))}
        <path
          fill="#fc7280"
          d="M131 163Q150 170 169 163C169 195 131 195 131 163Z"
        />
        <path d="M146 151H154L150 154Z" />
        {boat ? (
          <>
            <path fill={color} d="M6 236Q150 260 294 225L251 302H47Z" />
            <path stroke="white" strokeWidth="9" d="M35 262Q147 282 265 254" />
            <g className="oar">
              <path stroke="#925522" strokeWidth="11" d="M204 214L130 310" />
              <path stroke="#edac42" strokeWidth="24" d="M148 287L129 312" />
            </g>
          </>
        ) : (
          <>
            <path fill="#ebaa59" d="M62 235H238L220 312Q150 325 80 312Z" />
            <path stroke="#c17c38" d="M96 255L110 298M191 300L204 254" />
            <rect
              x="51"
              y="225"
              width="198"
              height="30"
              rx="14"
              fill="#ffd58b"
            />
          </>
        )}
        <circle cx="150" cy="273" r="30" fill={color} stroke="white" />
        <text
          x="150"
          y="286"
          textAnchor="middle"
          fontSize="36"
          fontWeight="1000"
          fill="white"
          stroke="none"
        >
          {red ? "B" : "A"}
        </text>
      </g>
    </svg>
  );
}
