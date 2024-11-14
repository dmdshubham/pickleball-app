import * as React from 'react';
import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

function ChatCourtsIcon(props:SvgProps) {
    return (
        <Svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            {...props}
        >
            <Rect
                x="1.75"
                y="4.75"
                width="20.5"
                height="14.5"
                rx="1.25"
                stroke="#D9F518"
                stroke-width="1.5"
                stroke-linejoin="round"
            />
            <Path d="M12 4L12 20" stroke="#D9F518" stroke-width="1.5" stroke-linecap="round" />
            <Path d="M19 8L19 16" stroke="#D9F518" stroke-width="1.5" />
            <Path d="M5 8L5 16" stroke="#D9F518" stroke-width="1.5" />
            <Path d="M22 16L2 16" stroke="#D9F518" stroke-width="1.5" />
            <Path d="M22 8L2 8" stroke="#D9F518" stroke-width="1.5" />
        </Svg>
    );
}

export default ChatCourtsIcon;