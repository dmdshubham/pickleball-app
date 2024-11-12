import * as React from "react"
import Svg, { Path } from "react-native-svg"

function UndoWhite(props) {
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
        d="M4.016 9.001H3.75a.748.748 0 01-.75-.75v-4a.749.749 0 011.281-.531l1.3 1.3a6.999 6.999 0 019.869.031 7 7 0 010 9.9 7 7 0 01-9.9 0 1.001 1.001 0 011.416-1.415 5 5 0 107.071-7.072 5 5 0 00-7.04-.032L8.28 7.72A.751.751 0 017.75 9H4.016z"
        fill="#fff"
      />
    </Svg>
  )
}

export default UndoWhite
