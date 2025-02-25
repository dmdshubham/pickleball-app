import { DefaultUserImg } from '@assets/images';
import RightChevron from '@assets/images/rightChevron';
import Card from '@components/Card';
import ProgressView from '@components/ProgressView';
import Text from '@components/Text';
import { Color, Fonts, FontSizes, Spacing, Steps } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { navigate } from '@utils/navUtils';
import {
  PERSONAL_INFO,
  PROFILE_GAME_INFO,
  PROFILE_SET_LOCATION,
} from '@constants/screens';
import * as screen from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useTheme } from '@styles/theme/ThemeProvider';

export const ProfileCard = () => {
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const userProps = useUserTrackingProps();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const handleStepNavigation = () => {
    const step = userData?.profile_step;
    switch ('true') {
      case step === 0:
        navigate(PERSONAL_INFO);
        break;
      case step === Steps.Step1:
        navigate(PERSONAL_INFO, { navigateToStep: Steps.Step2 });
        break;
      case step === Steps.Step2:
        navigate(PERSONAL_INFO, { navigateToStep: Steps.Step3 });
        break;
      case step === Steps.Step3:
        navigate(PROFILE_GAME_INFO);
        break;
      case step === Steps.Step4:
        navigate(PROFILE_SET_LOCATION);
        break;
      case step === Steps.Step5:
        navigate(screen.PROFILE_FAV_COURTS);
        break;
      case step === Steps.Step6:
        navigate(screen.PROFILE_AVAILABILITY);
        break;

      default:
        navigate(PROFILE_GAME_INFO);
    }
    amplitudeTrackEvent(amplitudeEvents.SET_UP_PROFILE, userProps, {
      screenName: screen.HOME_FEED,
    });
  };

  return (
    <Card cardStyle={styles.cardView}>
      <View style={styles.stepCountView}>
        <View>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            color={theme.colors.text}
            content={'Labels.homeFeed.Complete_Your_Profile'}
          />
          <View style={styles.innerStepView}>
            <DefaultUserImg
              color={theme.colors.text}
              height={Spacing.medium4}
              width={Spacing.medium4}
            />
            <Text
              content={`${userData?.profile_step}/${Steps.Step7}`}
              style={styles.textStep}
            />
            <ProgressView
              step={userData?.profile_step}
              totalSteps={Steps.Step7}
              stepCount={true}
              style={styles.progressView}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={handleStepNavigation}
          style={styles.rightArrow}>
          <RightChevron color={theme.colors.background} />
        </TouchableOpacity>
      </View>
    </Card>
  );
};
