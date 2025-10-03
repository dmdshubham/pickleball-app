import { TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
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
  subContent,
  textStyle
}: {
  editProfile?: boolean;
  content?: string | JSX.Element;
  style?: ViewStyle;
  isChecked: boolean;
  checkboxStyle?: ViewStyle;
  setIsChecked: (isChecked: boolean) => void;
  textStyle?: TextStyle
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);

  return (
    <View>
      <View style={[styles.checkBoxView, style]}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setIsChecked(!isChecked)}
          style={[
            [
              styles.check,
              checkboxStyle,
              editProfile ? styles.editProfileCheck : null,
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
            style={[globalStyles.secondaryText, textStyle]}
          />
        ) : (
          content
        )}
      </View>
      {subContent ? (
        typeof subContent === 'string' ? (
          <Text content={subContent} />
        ) : (
          subContent
        )
      ) : null}
    </View>
  );
};

export default CheckBox;
