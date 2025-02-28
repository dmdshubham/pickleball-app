

import * as React from 'react';
import Svg, { G, Path, SvgProps } from 'react-native-svg';

const CloseYellow = (props:SvgProps) => (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <G id="x-close">
            <Path id="Icon" d="M15 5L5 15M5 5L15 15" stroke="#D9F518" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
        </G>
    </Svg>
);
export default CloseYellow;

