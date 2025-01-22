import { View } from 'react-native';

import ToggleSwitch from '@components/ToggleSwitch';
import { FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import Text from '@components/Text';
import { ToggleOptionsPropsType } from '../../types';
import { createAndPlayStyles } from '../../styles';

const ToggleOptions = ({
  title,
  onChangeToggle,
  isToggled,
}: ToggleOptionsPropsType) => {
  return (
    <View style={createAndPlayStyles.toggleContainer}>
      <Text
        fontSize={rf(FontSizes.fontMedium1)}
        style={createAndPlayStyles.toggleText}
        content={title}
      />
      <ToggleSwitch isToggled={isToggled} onChangeToggle={onChangeToggle} />
    </View>
  );
};
export default ToggleOptions;
