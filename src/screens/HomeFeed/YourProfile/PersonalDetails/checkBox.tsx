import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { createStyles } from '../styles';
import { Color } from '@constants/common';
import CheckYello from '@assets/images/checkYellow';
import { commonStyles } from '@styles/globalStyles';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';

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
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  return (
    <View style={[styles.checkBoxView, style]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => setIsChecked(!isChecked)}
        style={[
          [
            styles.check,
            checkboxStyle,
            editProfile ? { height: 20, width: 20, borderRadius: 5 } : null,
          ],
          {
            borderColor: isChecked ? theme.colors.primary : Color.lightGrey,
          },
        ]}>
        {isChecked ? (
          <CheckYello editProfile color={theme.colors.primary} />
        ) : null}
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
