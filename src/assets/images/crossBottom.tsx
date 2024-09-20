import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function CrossBottom(props) {
  return (
    <Svg
      width={56}
      height={56}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect width={56} height={56} rx={28} fill="#D9F518" />
      <Path
        d="M36.161 41.345L15.655 20.84l5.184-5.184L41.346 36.16l-5.185 5.184zm-15.322 0l-5.184-5.184 20.506-20.506 5.184 5.184L20.84 41.345z"
        fill="#15121E"
      />
    </Svg>
  )
}

export default CrossBottom;
