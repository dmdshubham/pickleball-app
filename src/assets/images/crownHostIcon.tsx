import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function CrownHostIcon(props) {
  return (
    <Svg
      width={15}
      height={14}
      viewBox="0 0 15 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_19752_1000)">
        <Path
          d="M8.047 2.898c.297-.191.495-.538.495-.93 0-.604-.466-1.093-1.042-1.093-.576 0-1.042.49-1.042 1.094 0 .393.198.738.495.93L5.461 6.031c-.237.498-.852.64-1.266.293l-2.32-1.95c.13-.183.208-.41.208-.656 0-.605-.466-1.094-1.041-1.094C.466 2.625 0 3.115 0 3.719c0 .604.466 1.094 1.042 1.094h.018l1.19 6.874c.143.831.833 1.438 1.64 1.438h7.22c.804 0 1.494-.604 1.64-1.438l1.19-6.874h.018c.576 0 1.042-.49 1.042-1.094 0-.605-.466-1.094-1.042-1.094-.575 0-1.041.49-1.041 1.094 0 .246.078.473.208.656l-2.32 1.95c-.414.347-1.029.205-1.266-.293L8.047 2.898z"
          fill={props.color ?? "#572BD6"}
        />
      </G>
      <Defs>
        <ClipPath id="clip0_19752_1000">
          <Path fill="#fff" d="M0 0H15V14H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default CrownHostIcon
