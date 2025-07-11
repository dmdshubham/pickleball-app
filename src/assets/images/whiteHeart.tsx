import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

function WhiteHeart(props: SvgProps) {
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      x="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M3.892 10.16l4.183 3.904a.94.94 0 001.283 0l4.182-3.905a3.463 3.463 0 001.102-2.535V7.49a3.308 3.308 0 00-5.648-2.34l-.278.278-.277-.278A3.31 3.31 0 002.79 7.49v.134c0 .961.398 1.88 1.101 2.535z"
        fill="#fff"
      />
    </Svg>
  );
}

export default WhiteHeart;
