import * as React from "react"
import Svg, { Path } from "react-native-svg"

function WhiteClock(props) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M10 2a8 8 0 110 16 8 8 0 010-16zm-.75 3.75V10c0 .25.125.484.334.625l3 2a.748.748 0 001.041-.21.748.748 0 00-.21-1.04L10.75 9.6V5.75A.748.748 0 0010 5a.748.748 0 00-.75.75z"
        fill="#fff"
      />
    </Svg>
  )
}

export default WhiteClock
