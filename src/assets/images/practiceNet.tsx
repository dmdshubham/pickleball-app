import * as React from "react"
import Svg, { Path } from "react-native-svg"

function PracticeNet(props) {
  return (
    <Svg
      width={25}
      height={25}
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M2.083 6.25v12.5M6.25 6.25v8.333M10.416 6.25v8.333M14.583 6.25v8.333M18.75 6.25v8.333M22.916 6.25v12.5M22.916 14.583H2.084M22.916 10.417H2.084M22.916 6.25H2.084"
        stroke="#fff"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  )
}

export default PracticeNet