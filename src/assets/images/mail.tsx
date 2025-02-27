import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function Mail(props) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M5.5 6h13c.813 0 1.5.688 1.5 1.5 0 .5-.25.938-.625 1.219l-6.781 5.094a.986.986 0 01-1.219 0L4.594 8.718A1.496 1.496 0 014 7.5 1.5 1.5 0 015.5 6zM4 9.5l6.781 5.125a2.016 2.016 0 002.406 0L20 9.5V16c0 1.125-.906 2-2 2H6c-1.125 0-2-.875-2-2V9.5z"
        fill={props.color ?? "#D9F518"}
      />
    </Svg>
  );
}

export default Mail;
