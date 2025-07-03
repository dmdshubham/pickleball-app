import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Percentages,
} from '@constants/common';
import { StyleProp, View, ViewStyle } from 'react-native';
import Text from '../Text';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface LocationDeniedViewProps {
  handleGoToSetting: () => void;
  buttonLabel?: string;
  title?: string;
  customStyle?: StyleProp<ViewStyle>;
}

const LocationDeniedView = ({
  handleGoToSetting,
  buttonLabel = 'Labels.onboarding.Enable_Location_Button',
  title = 'Labels.onboarding.Location_Denied',
  customStyle,
}: LocationDeniedViewProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={{ ...styles.accessDeniedTextContainer, ...customStyle }}>
      <Text
        content={title}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontMedium1}
        style={styles.textStyle}
        color={theme.colors.text}
      />
      <View style={styles.enableLocationBtnContainer}>
        <Button
          width={Percentages.percent95}
          title={buttonLabel}
          role={ButtonRole.transparentContainerYellow}
          color={theme.colors.text}
          onPress={() => handleGoToSetting()}
          style={styles.buttonStyle}
        />
      </View>
    </View>
  );
};

export default LocationDeniedView;
