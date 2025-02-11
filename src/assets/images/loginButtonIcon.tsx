import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function LoginButtonIcon(props) {
  const fillColor = props.color ?? 'white';
  return (
    <Svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M0.832031 16.6667L4.69238 3.63918C4.89286 2.96297 5.5 2.5 6.1896 2.5H11.8571L7.99678 15.5275C7.7963 16.2037 7.18916 16.6667 6.49956 16.6667H0.832031Z"
        fill="#594EA0"
      />
      <Path
        d="M0.832031 16.6667L4.69238 3.63918C4.89286 2.96297 5.5 2.5 6.1896 2.5H11.8571L7.99678 15.5275C7.7963 16.2037 7.18916 16.6667 6.49956 16.6667H0.832031Z"
        fill={fillColor}
      />
      <Path
        d="M10.6386 11.0468L12.8339 3.63927C13.0344 2.96307 13.6416 2.50009 14.3312 2.50009H19.9987L17.8033 9.90766C17.6029 10.5839 16.9957 11.0468 16.3061 11.0468H10.6386Z"
        fill="#594EA0"
      />
      <Path
        d="M10.6386 11.0468L12.8339 3.63927C13.0344 2.96307 13.6416 2.50009 14.3312 2.50009H19.9987L17.8033 9.90766C17.6029 10.5839 16.9957 11.0468 16.3061 11.0468H10.6386Z"
        fill={fillColor}
      />
    </Svg>
  );
}

export default LoginButtonIcon;
