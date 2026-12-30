import Image from "next/image"

export function ChapterArt({ name }: { name: "case" | "books" | "press" }) {
  return (
    <div className="chapter-art" aria-hidden="true">
      <svg viewBox="0 0 500 500" fill="none" stroke="currentColor">
        <path
          className="air-route"
          d="M-65 426 C145 539 511 162 380 64 S-46 192 30 302 S413 407 562 111"
        />
        <g className="route-plane" stroke="#805214" strokeLinejoin="round" strokeWidth="1.5">
          <path fill="#fff5da" d="M-34 -21 38 0 -33 17 -17 1Z" />
          <path fill="#efb44b" d="M-17 1 38 0 -12 7 -17 19Z" />
          <path fill="#bd7828" d="M-17 19 -12 7 0 10Z" />
        </g>
      </svg>
      <Image src={`/studio/${name}.webp`} alt="" width={840} height={840} />
    </div>
  )
}

export function Scene({ name }: { name: "desk" | "night" }) {
  return (
    <div className={`scene ${name}`} aria-hidden="true">
      <Image src={`/studio/${name}.webp`} alt="" fill unoptimized />
    </div>
  )
}
