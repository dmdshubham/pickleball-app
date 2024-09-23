import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function WhiteCheck(props) {
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect x={0.5} y={0.5} width={15} height={15} rx={7.5} fill="#fff" />
      <Rect x={0.5} y={0.5} width={15} height={15} rx={7.5} stroke="#fff" />
      <Path
        d="M11.334 5.5L6.75 10.083 4.667 8"
        stroke="#15121E"
        strokeWidth={1.66667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default WhiteCheck
