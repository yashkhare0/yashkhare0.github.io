// Paths follow the two silhouettes in the original square illustration.
export function Portrait() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="moon-drift">
        <svg viewBox="0 0 550 550" className="hero-portrait">
          <defs>
            <linearGradient id="moon" x2=".28" y2="1">
              <stop stopColor="#ffe7a7" />
              <stop offset="1" stopColor="#ed854b" />
            </linearGradient>
            <clipPath id="frame">
              <circle cx="275" cy="275" r="248" />
            </clipPath>
            <clipPath id="profile">
              <path d="M136 177 155 144 168 136 148 135 162 122 141 122 158 110 147 102 166 96 155 89 170 88 149 69 175 74 168 56 182 58 174 38 201 43 198 22 219 30 217 20 237 27 237 16 258 26 256 16 272 29 272 20 283 35 284 24 288 37 304 34 295 41 312 44 304 46 319 54 305 53Q325 63 333 83Q355 79 370 119L386 117Q393 96 407 94L429 83Q464 18 510 0H550V550H70Z" />
            </clipPath>
            <clipPath id="pup">
              <path d="M0 398Q16 371 22 290Q16 264 28 234L19 238 42 216C61 183 89 161 125 155Q180 140 222 173Q264 198 299 248L350 286 345 289Q374 320 367 352L357 342 348 377 332 404 348 445Q331 439 317 425L299 441 271 454Q249 494 214 479Q150 507 96 479Q44 488 36 455Q8 467 0 398Z" />
            </clipPath>
          </defs>
          <circle
            className="moon"
            cx="275"
            cy="275"
            r="248"
            fill="url(#moon)"
          />
          <g className="lunar-track" fill="none" stroke="currentColor">
            <circle cx="275" cy="275" r="269" opacity=".36" />
            <circle
              cx="275"
              cy="275"
              r="260"
              opacity=".7"
              strokeDasharray="1 9"
            />
            <circle cx="544" cy="275" r="5" fill="currentColor" />
          </g>
          <g clipPath="url(#frame)">
            <image
              href="/yash.jpg"
              width="550"
              height="550"
              clipPath="url(#profile)"
            />
            <image
              href="/yash.jpg"
              width="550"
              height="550"
              clipPath="url(#pup)"
            />
          </g>
          <g className="pup">
            <image
              href="/yash.jpg"
              width="550"
              height="550"
              clipPath="url(#pup)"
            />
            <g className="blink" fill="#efcf98">
              <path d="M41 275Q87 265 134 268Q124 313 88 311Q47 314 41 275M198 266Q245 264 274 279Q265 321 223 306Q203 300 198 266" />
              <path
                d="M47 281q36 17 81-2M205 275q28 20 61 10"
                fill="none"
                stroke="#38251a"
                strokeWidth="3"
              />
            </g>
          </g>
          <g fill="currentColor">
            <path d="M60 88Q64 118 85 120Q64 122 60 152Q56 122 35 120Q56 118 60 88" />
            <path d="M478 414Q483 454 512 458Q483 462 478 502Q473 462 444 458Q473 454 478 414" />
            <path d="M517 399Q519 416 532 418Q519 420 517 437Q515 420 502 418Q515 416 517 399" />
          </g>
        </svg>
      </div>
    </div>
  )
}
