const houses = [
  [0, 25],
  [87, 47],
  [175, 34],
  [268, 61],
  [354, 75],
  [446, 54],
  [531, 77],
  [624, 85],
  [710, 76],
  [800, 82],
  [890, 71],
  [980, 86],
  [1071, 53],
  [1160, 69],
  [1251, 47],
  [1340, 37],
  [1430, 60],
  [1520, 22],
]

// A block of mansard roofs. Reuse its silhouettes at different depths.
function Rooftops() {
  return (
    <svg
      className="roofs"
      viewBox="0 0 1600 230"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <pattern
          id="windows"
          width="21"
          height="31"
          patternUnits="userSpaceOnUse"
        >
          <path fill="#080d18" d="M6 4h9v17H6z" />
          <path stroke="#b28868" opacity=".3" d="M4 23h13M3 2h15M0 26h21" />
        </pattern>
        <g id="house">
          <path fill="currentColor" d="M0 37 10 5h72l14 32v200H0Z" />
          <path
            d="M17 7v-21h11V7M19-14v-7m7 7v-7M63 5V-8h8V5"
            stroke="currentColor"
            strokeWidth="5"
          />
          <path d="M9 5h74M0 37h96M0 41h96" stroke="#fdc280" opacity=".32" />
          <path fill="url(#windows)" d="M5 57h84v165H5z" />
          <path fill="#060911" opacity=".4" d="M82 6 96 37v194H82Z" />
          {[18, 43, 68].map((x) => (
            <path
              key={x}
              fill="#090e18"
              stroke="#e5b683"
              strokeOpacity=".3"
              d={`M${String(x)} 30v-9l5-4 5 4v9z`}
            />
          ))}
        </g>
        <g id="block">
          {houses.map(([x, y], i) => (
            <g key={x} transform={`translate(${String(x)} ${String(y)})`}>
              <use href="#house" />
              <path
                fill="#ffca81"
                opacity={i % 3 ? 0.75 : 0.38}
                d={`M${String(i % 2 ? 19 : 69)} 22h7v7h-7zM${String(
                  6 + (i % 4) * 21
                )} 67h8v15h-8zM${String(
                  6 + ((i * 3 + 1) % 4) * 21
                )} 98h8v15h-8z`}
              />
            </g>
          ))}
        </g>
      </defs>
      <use
        href="#block"
        color="#473743"
        transform="translate(0 10) scale(.5 .76)"
      />
      <use
        href="#block"
        color="#473743"
        transform="translate(1600 10) scale(-.5 .76)"
      />
      <use href="#block" color="#222333" transform="translate(0 24)" />
    </svg>
  )
}

function Tower() {
  return (
    <svg className="tower" viewBox="0 0 180 400" fill="currentColor">
      <defs>
        <g id="iron">
          <path d="M89 40C83 211 66 302 3 391h30C78 284 85 213 93 40Z" />
          <path d="M19 375Q90 294 161 375L141 342H39Z" />
          <path
            d="m88 73-3 50 9 10-12 23 14 18-17 20 21 24-28 25 36 22-49 26 67 34-88 16"
            stroke="currentColor"
            fill="none"
            strokeWidth="3"
          />
          <path
            d="M83 99Q78 269 17 386"
            fill="none"
            stroke="#ffd28b"
            strokeWidth="2"
            strokeDasharray="2 5"
          />
        </g>
      </defs>
      <use href="#iron" />
      <use href="#iron" transform="translate(180) scale(-1 1)" />
      <path d="M89 5h2v18h3v7h4v11H82V30h4v-7h3zM79 41h22v5H79zM58 262h64v9H58zM34 318h112v11H34z" />
      <path
        d="M80 42h20M58 264h64M34 320h112"
        stroke="#ffcd83"
        strokeWidth="2"
      />
      <circle cx="90" cy="5" r="3" fill="#ffd686" />
    </svg>
  )
}

export function Paris() {
  return (
    <div className="paris" aria-hidden="true">
      <div className="hero-sky" />
      <svg
        className="stars"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
      >
        {Array.from({ length: 155 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 347) % 1440}
            cy={(i * i * 73 + 37 * i) % 793}
            r={(i % 4) * 0.32 + 0.35}
            opacity={(i % 5) * 0.12 + 0.19}
          />
        ))}
        {[
          [95, 247],
          [584, 172],
          [878, 205],
          [782, 470],
          [1344, 504],
          [352, 85],
          [1257, 112],
        ].map(([x, y], i) => (
          <path
            className="glint"
            key={x}
            style={{ animationDelay: String(-i * 0.7) + "s" }}
            transform={`translate(${String(x)} ${String(y)})`}
            d="M0-12Q1-1 8 0Q1 1 0 12Q-1 1-8 0Q-1-1 0-12"
          />
        ))}
      </svg>
      <div className="meteor" />
      <Tower />
      <Rooftops />
      <div className="near-roof" />
    </div>
  )
}
