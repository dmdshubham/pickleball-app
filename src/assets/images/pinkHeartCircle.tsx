import * as React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

function PinkHeartCicle(props) {
  return (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"  {...props}>
      <Rect width="32" height="32" rx="16" fill="#FF4B95" />
      <Path d="M10.8929 17.159L15.0757 21.0641C15.2493 21.2261 15.4785 21.3164 15.7169 21.3164C15.9554 21.3164 16.1845 21.2261 16.3581 21.0641L20.541 17.159C21.2447 16.5039 21.6429 15.5849 21.6429 14.6243V14.49C21.6429 12.872 20.4739 11.4924 18.879 11.2261C17.8234 11.0502 16.7493 11.3951 15.9947 12.1498L15.7169 12.4275L15.4392 12.1498C14.6845 11.3951 13.6105 11.0502 12.5549 11.2261C10.96 11.4924 9.79102 12.872 9.79102 14.49V14.6243C9.79102 15.5849 10.1892 16.5039 10.8929 17.159Z" fill="white" />
    </Svg>
  );
}

export default PinkHeartCicle;

