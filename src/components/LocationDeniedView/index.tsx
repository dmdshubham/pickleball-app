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
import { styles } from './styles';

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
  return (
    <View style={{ ...styles.accessDeniedTextContainer, ...customStyle }}>
      <Text
        content={title}
        fontFamily={Fonts.sfProRegular}
        fontSize={FontSizes.fontSmall4}
        style={styles.textStyle}
        color={Color.lightWhite}
      />
      <View style={styles.enableLocationBtnContainer}>
        <Button
          width={Percentages.percent95}
          title={buttonLabel}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={() => handleGoToSetting()}
          style={styles.buttonStyle}
        />
      </View>
    </View>
  );
};

export default LocationDeniedView;
