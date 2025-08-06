import { View } from 'react-native';
import Text from '../Text';
import Button from '@components/Button';
import { ButtonRole } from '@constants/common';
import ModalView from '@components/ModalView';
import { createStyles } from '../LocationModal/styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface LocationModalProps {
  handleContinue: () => void;
}

const LocationGrantedPopup = ({ handleContinue }: LocationModalProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <ModalView>
      <View style={styles.centeredView}>
        <View style={[styles.modalView, styles.largePadding]}>
          <Text
            content={'Labels.onboarding.Location_Grated'}
            style={[styles.primaryText, styles.extraStyle]}
          />
          <Text
            content={'Labels.onboarding.Location_Grated_Desc'}
            style={[styles.subHeading, styles.marginBottom16]}
          />
          <Button
            color={theme.colors.iconColor}
            title={'Buttons.CONTINUE'}
            role={ButtonRole.primary}
            onPress={handleContinue}
          />
        </View>
      </View>
    </ModalView>
  );
};

export default LocationGrantedPopup;
