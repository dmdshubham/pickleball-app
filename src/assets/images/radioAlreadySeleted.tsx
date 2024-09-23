import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function RadioAlreadySeleted(props) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect
        x={0.277778}
        y={0.277778}
        width={19.4444}
        height={19.4444}
        rx={9.72222}
        stroke="#67656D"
        strokeWidth={0.555556}
      />
      <Path
        d="M13.703 7.222l-5.092 5.093L6.296 10"
        stroke="#959499"
        strokeWidth={1.11111}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default RadioAlreadySeleted
