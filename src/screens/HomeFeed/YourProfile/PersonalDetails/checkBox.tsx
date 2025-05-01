import { TouchableOpacity, View } from 'react-native';
import { InputProps } from '../types';
import InputBox from './InputBox';
import { styles } from '../styles';
import { Color } from '@constants/common';
import CheckYello from '@assets/images/checkYellow';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';

const CheckBox = ({
  isChecked,
  setIsChecked,
  editProfile,
  content,
  style,
}: {
  isChecked: boolean;
  setIsChecked: (isChecked: boolean) => void;
}) => {
  return (
    <View style={[styles.checkBoxView, style]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => setIsChecked(!isChecked)}
        style={[
          [
            styles.check,
            editProfile ? { height: 16, width: 16, borderRadius: 5 } : null,
          ],
          {
            borderColor: isChecked ? Color.arcticLime : Color.lightGrey,
          },
        ]}>
        {isChecked ? <CheckYello editProfile color={Color.arcticLime} /> : null}
      </TouchableOpacity>
      <Text
        content={content ?? 'Labels.onboarding.showCityToPublic'}
        style={globalStyles.secondaryText}
      />
    </View>
  );
};

export default CheckBox;
