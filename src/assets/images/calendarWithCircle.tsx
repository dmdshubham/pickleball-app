import Svg, { Path, Rect, SvgProps } from 'react-native-svg';

export const CalendarCircleIcon = (props: SvgProps) => {
  return (
    <Svg width="36" height="37" viewBox="0 0 36 37" fill="none" {...props}>
      <Rect x="0.5" y="1" width="35" height="35" rx="17.5" stroke="#D9F518" />
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M16 11.5C16 10.9469 15.5531 10.5 15 10.5C14.4469 10.5 14 10.9469 14 11.5V12.5H12.5C11.6719 12.5 11 13.1719 11 14V15.5H25V14C25 13.1719 24.3281 12.5 23.5 12.5H22V11.5C22 10.9469 21.5531 10.5 21 10.5C20.4469 10.5 20 10.9469 20 11.5V12.5H16V11.5ZM25 16.5H11V25C11 25.8281 11.6719 26.5 12.5 26.5H23.5C24.3281 26.5 25 25.8281 25 25V16.5Z"
        fill="white"
      />
    </Svg>
  );
};
