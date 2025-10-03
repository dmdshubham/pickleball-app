import * as React from 'react';
import Svg, { Circle, Rect } from 'react-native-svg';

function SelectedRadioIcon(props) {
    return (
        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <Rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="#572BD6" />
            <Circle cx="10" cy="10" r="4" fill="#572BD6" />
        </Svg>
    );
}

export default SelectedRadioIcon;
