import * as React from "react"
import Svg, { Path, Ellipse, Rect } from "react-native-svg"

function NoPendingGames(props) {
  return (
    <Svg
      width={138}
      height={107}
      viewBox="0 0 138 107"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M46.432 35.082v30.729a6 6 0 006 6h42.853a6 6 0 006-6V35.082m-54.853 0l24.382 14.36a6 6 0 006.09 0l24.381-14.36m-54.853 0h54.853"
        stroke="#959499"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Path
        d="M46.105 37.847h-4.31V70.55a6 6 0 006 6H93.28a4.542 4.542 0 004.542-4.541v0"
        stroke="#959499"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Ellipse
        cx={79.8}
        cy={61.5422}
        rx={1.95904}
        ry={1.97466}
        fill="#959499"
      />
      <Ellipse
        cx={86.853}
        cy={61.5422}
        rx={1.95904}
        ry={1.97466}
        fill="#959499"
      />
      <Ellipse
        cx={93.905}
        cy={61.5422}
        rx={1.95904}
        ry={1.97466}
        fill="#959499"
      />
      <Rect
        opacity={0.21}
        x={25.555}
        y={24.6292}
        width={10.9297}
        height={15.7719}
        rx={5}
        stroke="#959499"
        strokeWidth={2}
      />
      <Rect
        opacity={0.21}
        x={107.051}
        y={66.4922}
        width={10.9297}
        height={15.7719}
        rx={5}
        stroke="#959499"
        strokeWidth={2}
      />
      <Rect
        opacity={0.21}
        x={20.4615}
        y={47.1402}
        width={14.4559}
        height={17.3516}
        rx={5}
        stroke="#959499"
        strokeWidth={2}
      />
    </Svg>
  )
}

export default NoPendingGames;
