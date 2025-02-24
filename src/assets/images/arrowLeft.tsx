import * as React from "react"
import Svg, { Path } from "react-native-svg"

function ArrowLeft(props) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.957 3.293a1 1 0 01.083 1.32l-.083.094L5.665 11H20.25a1 1 0 01.117 1.993L20.25 13H5.664l6.293 6.293a1 1 0 01.083 1.32l-.083.094a1 1 0 01-1.32.083l-.094-.083-8-8a1 1 0 01-.083-1.32l.083-.094 8-8a1 1 0 011.414 0z"
        fill={props.color ?? "#D9F518"}
      />
    </Svg>
  )
}

export default ArrowLeft
