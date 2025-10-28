import * as React from 'react';
import Svg, { Path, Mask, G, Circle } from 'react-native-svg';

function TabFifthIconNew({ color, ...props }) {
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={29}
      height={29}
      viewBox="0 0 29 29"
      fill="none"
      {...props}>
      <Mask
        id="a"
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={29}
        height={29}>
        <Path fill="#D9D9D9" d="M0 0H29V29H0z" />
      </Mask>
      <G mask="url(#a)" stroke={color ?? '#fff'}>
        <Path
          d="M2.673 25.379a.85.85 0 00.337-.22l3.297-4.708c1.054-1.506-.443-3.736-1.33-5.866 0 0-1.252-2.521.124-4.487l5.173-7.388a3.606 3.606 0 015.019-.885l6.492 4.546-.005-.003c1.629 1.14 1.954 3.492.814 5.12l-2.587 3.694-2.586 3.694c-1.377 1.966-4.174 1.651-4.174 1.651-2.306-.105-4.435-.566-5.489.94l-3.297 4.709a.882.882 0 00-.09.391M2.673 25.38c-.21.037-.463.33-.523.416l-.06.086a.197.197 0 00.048.273l1.687 1.18c.086.06.21.044.273-.047l.06-.086c.06-.086.25-.424.213-.634M2.673 25.38l1.698 1.188"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <Circle cx={24.4688} cy={24.4688} r={2.78125} strokeWidth={3.5} />
      </G>
    </Svg>
  );
}

export default TabFifthIconNew;
