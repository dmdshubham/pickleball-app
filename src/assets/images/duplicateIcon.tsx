import Svg, { Path, SvgProps } from 'react-native-svg';

export const DuplicateIcon = (props: SvgProps) => {
  return (
    <Svg
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <Path
        d="M11.75 17.5H3V8.75H5.5V6.25H3C1.62109 6.25 0.5 7.37109 0.5 8.75V17.5C0.5 18.8789 1.62109 20 3 20H11.75C13.1289 20 14.25 18.8789 14.25 17.5V15H11.75V17.5ZM9.25 13.75H18C19.3789 13.75 20.5 12.6289 20.5 11.25V2.5C20.5 1.12109 19.3789 0 18 0H9.25C7.87109 0 6.75 1.12109 6.75 2.5V11.25C6.75 12.6289 7.87109 13.75 9.25 13.75Z"
        fill="#D9F518"
      />
    </Svg>
  );
};
