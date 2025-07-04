import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

export const DirectChatIcon = (props: SvgProps) => {
  return (
    <Svg
      width="22"
      height="23"
      viewBox="0 0 22 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M2.75 0.622559C1.2332 0.622559 0 1.85576 0 3.37256V15.7476C0 17.2644 1.2332 18.4976 2.75 18.4976H6.875V21.9351C6.875 22.1972 7.02109 22.4335 7.25313 22.5495C7.48516 22.6655 7.76445 22.6397 7.975 22.4851L13.2902 18.4976H19.25C20.7668 18.4976 22 17.2644 22 15.7476V3.37256C22 1.85576 20.7668 0.622559 19.25 0.622559H2.75Z"
        fill="currentColor"
      />
    </Svg>
  );
};
