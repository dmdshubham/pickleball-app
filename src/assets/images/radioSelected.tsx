import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function RadioSelected(props) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect width={20} height={20} rx={10} fill="#572BD6" />
      <Path
        d="M13.703 7.222l-5.092 5.093L6.296 10"
        stroke="#fff"
        strokeWidth={1.11111}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default RadioSelected
