import * as React from 'react';
import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

function NewCalendar(props: SvgProps) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={19}
      height={16}
      viewBox="0 0 19 16"
      fill="none">
      <Path
        d="M1.67 3A3.001 3.001 0 014.5 1h10c1.306 0 2.418.835 2.83 2H1.67z"
        fill={props.fill ? props.fill : '#fff'}
        stroke={props.stroke ? props.stroke : '#fff'}
        strokeWidth={2}
      />
      <Path
        d="M4.105 8.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM4.105 11.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM7.105 8.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM7.105 5.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM7.105 11.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM10.105 8.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM10.105 5.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM10.105 11.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM13 8.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0zM13 5.944a.947.947 0 011.895 0 .947.947 0 01-1.895 0z"
        fill={props.fill ? props.fill : '#fff'}
      />
      <Rect
        x={1.5}
        y={1}
        width={16}
        height={14}
        rx={3}
        stroke={props.stroke ? props.stroke : '#fff'}
        strokeWidth={2}
      />
    </Svg>
  );
}

export default NewCalendar;
