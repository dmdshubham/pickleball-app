import Svg, { Path, SvgProps } from 'react-native-svg';

interface DeleteTrashIconProps extends SvgProps {
  pathFill?: string;
}

export const DeleteTrashIcon = ({
  pathFill = '#D9F518',
  ...props
}: DeleteTrashIconProps) => {
  const { height = 16, width = 16 } = props || {};
  return (
    <Svg
      x="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      {...props}>
      <Path
        d="M7.027 2.243a1.07 1.07 0 01.957-.576h4.032c.405 0 .776.221.957.576l.241.465h3.215c.592 0 1.071.466 1.071 1.042 0 .576-.479 1.042-1.071 1.042H3.57C2.98 4.792 2.5 4.326 2.5 3.75c0-.576.479-1.042 1.071-1.042h3.215l.24-.465zM3.57 5.833H16.43V16.25c0 1.15-.961 2.083-2.143 2.083H5.714c-1.182 0-2.143-.934-2.143-2.083V5.833zm3.215 2.084a.53.53 0 00-.536.52v7.292c0 .287.241.521.536.521a.53.53 0 00.535-.52V8.437a.53.53 0 00-.535-.521zm3.214 0a.53.53 0 00-.536.52v7.292c0 .287.241.521.536.521a.53.53 0 00.536-.52V8.437A.53.53 0 0010 7.917zm3.214 0a.53.53 0 00-.535.52v7.292c0 .287.24.521.535.521a.53.53 0 00.536-.52V8.437a.53.53 0 00-.536-.521z"
        fill={pathFill ? pathFill : '#572BD6'}
      />
    </Svg>
  );
};
