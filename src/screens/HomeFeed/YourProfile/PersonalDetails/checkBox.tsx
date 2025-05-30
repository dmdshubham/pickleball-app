import { TouchableOpacity, View, ViewStyle } from 'react-native';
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
  checkboxStyle,
}: {
  editProfile?: boolean;
  content?: string | JSX.Element;
  style?: ViewStyle;
  isChecked: boolean;
  checkboxStyle?: ViewStyle;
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
            checkboxStyle,
            editProfile ? { height: 16, width: 16, borderRadius: 5 } : null,
          ],
          {
            borderColor: isChecked ? Color.arcticLime : Color.lightGrey,
          },
        ]}>
        {isChecked ? <CheckYello editProfile color={Color.arcticLime} /> : null}
      </TouchableOpacity>
      {typeof content === 'string' ? (
        <Text
          content={content ?? 'Labels.onboarding.showCityToPublic'}
          style={globalStyles.secondaryText}
        />
      ) : (
        content
      )}
    </View>
  );
};

export default CheckBox;
