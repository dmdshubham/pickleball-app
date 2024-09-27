import * as React from "react"
import Svg, { G, Rect, Path, Defs, ClipPath } from "react-native-svg"

function DrillsIcon(props) {
  return (
    <Svg
      width={18}
      height={19}
      viewBox="0 0 18 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_3116_49787)" stroke="#fff" strokeWidth={1.44}>
        <Rect x={1.47} y={4.05301} width={15.06} height={10.56} rx={1.2} />
        <Path d="M9 3.333v12" strokeLinecap="round" />
        <Path d="M14.25 6.333v6M3.75 6.333v6M16.5 12.333h-15M16.5 6.333h-15" />
      </G>
      <Defs>
        <ClipPath id="clip0_3116_49787">
          <Path fill="#fff" transform="translate(0 .333)" d="M0 0H18V18H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default DrillsIcon
