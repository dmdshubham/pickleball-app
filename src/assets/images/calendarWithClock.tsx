import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';

const CalendarWithClock = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="16"
    viewBox="0 0 18 16"
    fill="none"
    {...props}>
    <Path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M17.25 11.125C17.25 13.5412 15.2912 15.5 12.875 15.5C10.4588 15.5 8.5 13.5412 8.5 11.125C8.5 8.70875 10.4588 6.75 12.875 6.75C15.2912 6.75 17.25 8.70875 17.25 11.125ZM12.1669 9.13556L11.0519 9.60789L12.0712 12.0522H15.1352V10.8332H12.8748L12.1669 9.13556Z"
      fill={props.color ?? '#F6F6F6'}
    />
    <Path
      d="M13.5 5.5V4.125C13.5 2.46815 12.1569 1.125 10.5 1.125H4C2.34315 1.125 1 2.46815 1 4.125V8.125C1 9.78185 2.34315 11.125 4 11.125H7.25"
      stroke={props.color ?? '#F6F6F6'}
    />
    <Path
      d="M1.56301 2.5C1.78503 1.63739 2.56808 1 3.5 1H11C11.9319 1 12.715 1.63739 12.937 2.5H1.56301Z"
      fill={props.color ?? '#F6F6F6'}
      stroke={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="2.875"
      y="6.125"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="5.375"
      y="6.125"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="5.375"
      y="4.25"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="7.875"
      y="4.25"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="7.875"
      y="6.125"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="10.375"
      y="4.25"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="2.875"
      y="8"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
    <Rect
      x="5.375"
      y="8"
      width="1.25"
      height="1.25"
      rx="0.625"
      fill={props.color ?? '#F6F6F6'}
    />
  </Svg>
);
export default CalendarWithClock;
