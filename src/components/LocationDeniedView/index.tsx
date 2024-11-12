import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Percentages,
} from '@constants/common';
import { View } from 'react-native';
import Text from '../Text';
import { styles } from './styles';

interface LocationDeniedViewProps {
  handleGoToSetting: () => void;
  buttonLabel?: string;
  title?: string;
}

const LocationDeniedView = ({
  handleGoToSetting,
  buttonLabel = 'Labels.onboarding.Enable_Location_Button',
  title = 'Labels.onboarding.Location_Denied',
}: LocationDeniedViewProps) => {
  return (
    <View style={styles.accessDeniedTextContainer}>
      <Text
        content={title}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium1}
      />
      <View style={styles.enableLocationBtnContainer}>
        <Button
          width={Percentages.percent48}
          title={buttonLabel}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={() => handleGoToSetting()}
        />
      </View>
    </View>
  );
};

export default LocationDeniedView;
