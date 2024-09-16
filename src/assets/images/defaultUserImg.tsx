import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function DefaultUserImg(props) {
  const fill = props?.color ? props.color : '#67656D';
  const height = props?.height ? props?.height : '20';
  const width = props?.width ? props?.width : '17';
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 17 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        id="Primary"
        d="M8.16667 9.83333C9.40434 9.83333 10.5913 9.34167 11.4665 8.4665C12.3417 7.59133 12.8333 6.40434 12.8333 5.16667C12.8333 3.92899 12.3417 2.742 11.4665 1.86684C10.5913 0.991665 9.40434 0.5 8.16667 0.5C6.92899 0.5 5.742 0.991665 4.86684 1.86684C3.99167 2.742 3.5 3.92899 3.5 5.16667C3.5 6.40434 3.99167 7.59133 4.86684 8.4665C5.742 9.34167 6.92899 9.83333 8.16667 9.83333ZM6.50052 11.5833C2.90938 11.5833 0 14.4927 0 18.0839C0 18.6818 0.484896 19.1667 1.08281 19.1667H15.2505C15.8484 19.1667 16.3333 18.6818 16.3333 18.0839C16.3333 14.4927 13.424 11.5833 9.83281 11.5833H6.50052Z"
        fill={fill}
      />
    </Svg>
  );
}

export default DefaultUserImg;
