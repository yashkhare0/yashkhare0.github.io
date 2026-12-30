// The lids share the coordinate system of the original 2172 × 724 portrait.
export function SleepyEyes() {
  return (
    <svg className="sleepy-eyes" viewBox="0 0 2172 724" aria-hidden="true">
      <g fill="#f8ce96">
        <path
          className="lid-left"
          d="M319 405 Q321 392 429 385 L428 389 C400 392 335 395 322 406 Z"
        />
        <path
          className="lid-right"
          d="M533 386 Q635 384 648 403 L644 402 C624 395 572 389 534 388 Z"
        />
      </g>
      <g fill="none" stroke="#1b1511" strokeWidth="4" strokeLinecap="round">
        <path className="lash-left" d="M322 405 C334 394 399 392 426 389" />
        <path className="lash-right" d="M535 387 C574 389 624 393 644 401" />
      </g>
    </svg>
  )
}

export function Dream() {
  return (
    <div className="dream" aria-hidden="true">
      <div className="thoughts">
        <i />
        <i />
        <i />
      </div>
      <div className="sky">
        <div className="horizon" />
        <div className="cloud high" />
        <div className="cloud low" />
        <div className="air">
          {[0, 1, 2, 3].map((index) => (
            <i className="paper" key={index}>
              <b />
            </i>
          ))}
          <div className="glider">
            <div className="pilot">
              <i className="glint" />
            </div>
          </div>
        </div>
        <div className="cloud foreground" />
        <div className="cloud wake" />
      </div>
    </div>
  )
}
