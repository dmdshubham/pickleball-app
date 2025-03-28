import { View } from 'react-native';

import ToggleSwitch from '@components/ToggleSwitch';
import { FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import Text from '@components/Text';
import { ToggleOptionsPropsType } from '../../types';
import { createAndPlayStyles } from '../../styles';
import globalStyles from '@styles/globalStyles';

const ToggleOptions = ({
  title,
  onChangeToggle,
  isToggled,
}: ToggleOptionsPropsType) => {
  return (
    <View style={createAndPlayStyles.toggleContainer}>
      <View style={globalStyles.flex1}>
        <Text
          fontSize={FontSizes.fontMedium1}
          style={createAndPlayStyles.toggleText}
          content={title}
        />
      </View>
      <View style={createAndPlayStyles.toggleWrapper}>
        <ToggleSwitch isToggled={isToggled} onChangeToggle={onChangeToggle} />
      </View>
    </View>
  );
};
export default ToggleOptions;
