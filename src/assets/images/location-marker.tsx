import { Color } from '@constants/common';
import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath } from 'react-native-svg';

function Location_marker(props) {
  const { color = Color.arcticLime, width = '16', height = '16' } = props;
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G id="location-marker">
        <Path
          id="Primary"
          d="M8.49375 13.067C9.5625 11.7295 12 8.48783 12 6.66699C12 4.45866 10.2083 2.66699 8 2.66699C5.79167 2.66699 4 4.45866 4 6.66699C4 8.48783 6.4375 11.7295 7.50625 13.067C7.7625 13.3857 8.2375 13.3857 8.49375 13.067ZM8 5.33366C8.35362 5.33366 8.69276 5.47413 8.94281 5.72418C9.19286 5.97423 9.33333 6.31337 9.33333 6.66699C9.33333 7.02061 9.19286 7.35975 8.94281 7.6098C8.69276 7.85985 8.35362 8.00033 8 8.00033C7.64638 8.00033 7.30724 7.85985 7.05719 7.6098C6.80714 7.35975 6.66667 7.02061 6.66667 6.66699C6.66667 6.31337 6.80714 5.97423 7.05719 5.72418C7.30724 5.47413 7.64638 5.33366 8 5.33366Z"
          fill={color}
        />
      </G>
    </Svg>
  );
}

export default Location_marker;
