import * as React from 'react';
import Svg, { Path, G } from 'react-native-svg';

function SinglesHuman(props) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      viewBox="0 0 32 32"
      fill={'#FFF'}
      {...props}>
      <G>
        <G id="Layer_1">
          <G>
            <Path d="M19.2,16.4h-6.5c-4.3,0-7.8,3.5-7.8,7.8v6.2h22.2v-6.2c0-4.3-3.5-7.8-7.8-7.8ZM24.8,28.1H7.2v-3.9c0-3,2.5-5.5,5.5-5.5h6.5c3,0,5.5,2.5,5.5,5.5v3.9Z" />
            <Path d="M16,15.1c3.7,0,6.8-3,6.8-6.8s-3-6.8-6.8-6.8-6.8,3-6.8,6.8,3,6.8,6.8,6.8ZM16,3.9c2.5,0,4.5,2,4.5,4.5s-2,4.5-4.5,4.5-4.5-2-4.5-4.5,2-4.5,4.5-4.5Z" />
          </G>
        </G>
      </G>
    </Svg>
  );
}

export default SinglesHuman;
