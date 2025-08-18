import { View } from 'react-native';
import Text from '../Text';
import { ReactNode } from 'react';
import OnboardingFooter from '../Footer/Onboarding';
import { Chat, Map, Singles } from '../../assets/images';
import ModalView from '@components/ModalView';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';

interface LocationModalProps {
  handleMayBeLater: () => void;
  handleAllow: () => void;
}

const LocationModal = ({
  handleMayBeLater,
  handleAllow,
}: LocationModalProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const renderPoints = (text: string, image: ReactNode) => {
    return (
      <View style={[styles.points, styles.marginBottom11]}>
        {image}
        <Text content={text} style={[styles.normalText, styles.marfinLeft8]} />
      </View>
    );
  };

  return (
    <ModalView>
      <View style={styles.centeredView}>
        <View
          style={[
            styles.modalView,
            styles.largePadding,
            styles.bottomLargePadding,
          ]}>
          <Text
            content={'Labels.onboarding.Allow_Access_To_Your_Location'}
            style={[styles.primaryText, styles.extraStyle]}
          />
          <Text
            content={'Labels.onboarding.Without_Location_Access'}
            style={[styles.subHeading, styles.marginBottom16]}
          />
          <Text
            content={'Labels.onboarding.We_Use_Your_Location'}
            style={[styles.header2, styles.marginBottom11]}
          />
          {renderPoints(
            'Labels.onboarding.Find_Games_Near',
            <Singles color={theme.colors.primary} />,
          )}
          {renderPoints(
            'Labels.onboarding.Find_Courts_Near',
            <Map color={theme.colors.primary} />,
          )}
          {renderPoints(
            'Labels.onboarding.Find_Groups_Chats_Near',
            <Chat color={theme.colors.primary} />,
          )}
        </View>
        <OnboardingFooter
          backTitle={'Buttons.MAY_BE_LATER'}
          nextTitle={'Buttons.ALLOW'}
          onBackPress={handleMayBeLater}
          onNextPress={handleAllow}
          style={styles.bgBlack}
        />
      </View>
    </ModalView>
  );
};

export default LocationModal;
