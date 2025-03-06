import * as React from "react"
import Svg, { G, Circle, Path } from "react-native-svg"

function DoubleElimination(props) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G fill="#D9F518">
        <Circle cx={3.6} cy={3.6} r={3.6} transform="matrix(-1 0 0 1 14.4 8)" />
        <Path
          d="M8.4 17.6h4.8a2 2 0 012 2V23a1 1 0 01-1 1H6.4v-4.4a2 2 0 012-2z"
          stroke="#D9F518"
          strokeWidth={2}
          strokeMiterlimit={10}
          strokeLinecap="round"
        />
      </G>
      <G stroke="#D9F518" strokeWidth={2} strokeLinecap="round">
        <Path d="M24.8 8.8l-5.6 5.6M24.8 14.4l-5.6-5.6" />
      </G>
      <G stroke="#D9F518" strokeWidth={2} strokeLinecap="round">
        <Path d="M24.8 18.4L19.2 24M24.8 24l-5.6-5.6" />
      </G>
    </Svg>
  )
}

export default DoubleElimination
