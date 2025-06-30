import * as React from "react"
import Svg, { Path } from "react-native-svg"

function ShareIcon(props) {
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
        d="M14 9a3 3 0 10-2.978-2.628L8.082 7.84A3 3 0 106 13c.808-.001 1.543-.32 2.08-.842l2.94 1.47a3 3 0 10.897-1.787l-2.94-1.47C8.994 10.25 9 10.128 9 10a2.9 2.9 0 00-.022-.372l2.94-1.469C12.457 8.681 13.192 9 14 9z"
        fill={props.color ?? "#000"}
      />
    </Svg>
  )
}

export default ShareIcon
