import * as React from 'react';
import Svg, { Path, G } from 'react-native-svg';

function TableList(props) {
  return (
    <Svg
      width="16"
      height="14"
      viewBox="0 0 16 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G id="table-list">
        <Path
          id="Primary"
          d="M3.5 1.3502C2.34129 1.3502 1.4 2.29148 1.4 3.4502V10.9502C1.4 12.1089 2.34129 13.0502 3.5 13.0502H12.5C13.6587 13.0502 14.6 12.1089 14.6 10.9502V3.4502C14.6 2.29148 13.6587 1.3502 12.5 1.3502H3.5ZM4.4 4.3502H4.1V4.0502H4.4V4.3502ZM7.1 4.3502V4.0502H11.9V4.3502H7.1ZM4.4 7.3502H4.1V7.0502H4.4V7.3502ZM7.1 7.3502V7.0502H11.9V7.3502H7.1ZM4.4 10.3502H4.1V10.0502H4.4V10.3502ZM7.1 10.3502V10.0502H11.9V10.3502H7.1Z"
          fill="#D9F518"
          stroke="#2C2934"
          stroke-width="1.2"
        />
      </G>
    </Svg>
  );
}

export default TableList;
