import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function PlusYellowHeader(props) {
    return (
        <Svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <Path
                d="M11.5 1.75C11.5 0.920312 10.8297 0.25 10 0.25C9.17031 0.25 8.5 0.920312 8.5 1.75V8.5H1.75C0.920312 8.5 0.25 9.17031 0.25 10C0.25 10.8297 0.920312 11.5 1.75 11.5H8.5V18.25C8.5 19.0797 9.17031 19.75 10 19.75C10.8297 19.75 11.5 19.0797 11.5 18.25V11.5H18.25C19.0797 11.5 19.75 10.8297 19.75 10C19.75 9.17031 19.0797 8.5 18.25 8.5H11.5V1.75Z"
                fill="#D9F518"
            />
        </Svg>

    );
}

export default PlusYellowHeader;
