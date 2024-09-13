import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function PracticeNet(props) {
  return (
    <Svg
      width={32}
      height={33}
      viewBox="0 0 32 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect y={0.555664} width={32} height={32} rx={16} fill="#15121E" />
      <Path
        d="M6.083 10.806v12.5M10.25 10.806v8.333M14.416 10.806v8.333M18.583 10.806v8.333M22.75 10.806v8.333M26.916 10.806v12.5M26.916 19.139H6.084M26.916 14.972H6.084M26.916 10.806H6.084"
        stroke="#fff"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  )
}

export default PracticeNet;
