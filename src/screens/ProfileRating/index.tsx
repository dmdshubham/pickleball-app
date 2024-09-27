import React from 'react';
import { ScrollView, View } from 'react-native';
import Text from '../../components/Text';
import { Labels } from '../../constants/labels';
import OnboardingFooter from '../../components/Footer/Onboarding';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import { ButtonRole, Color, Steps } from '@constants/common';
import Dupr from '@assets/images/dupr';
import Button from '@components/Button';
import { Links } from '@constants/links';
import { DUPR_CONNECTION, PROFILE_SET_LOCATION } from '@constants/screens';
import ProgressView from '@components/ProgressView';
import { navigate, goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const ProfileRating = () => {
  const redirectToNextScreen = () => navigate(PROFILE_SET_LOCATION);

  const handleConnectToDupr = () => {
    navigate(DUPR_CONNECTION, {
      title: Labels.ratings.Dupr,
      rightText: Labels.ratings.Help,
    });
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.padding24}>
          <ProgressView step={Steps.Step5} totalSteps={Steps.Step8} />
        </View>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.scrollViewInnerContent}>
            <Text
              content={Labels.ratings.Rating_Header}
              style={globalStyles.primaryText}
            />
            <View style={styles.duprView}>
              <View>
                <Dupr />
                <Text
                  content={Labels.ratings.Powered_By_DUPR}
                  style={globalStyles.smallText}
                  links={[
                    {
                      text: Labels.ratings.Dupr,
                      onPress: () =>
                        navigate(DUPR_CONNECTION, {
                          uri: Links.Dupr_Url,
                        }),
                      style: { color: Color.arcticLime },
                    },
                  ]}
                />
              </View>
              <View style={styles.duprSubView}>
                <Text
                  content={Labels.ratings.DUPR_Rating}
                  style={globalStyles.header2}
                />
                <Text
                  content={Labels.ratings.No_DUPR_Ratings}
                  style={[globalStyles.secondaryText, styles.noRatingTxt]}
                />
                <Button
                  title={Labels.ratings.Connect_My_DUPR}
                  role={ButtonRole.duprConnectButton}
                  color={Color.white}
                  onPress={handleConnectToDupr}
                />
              </View>
            </View>
            <Text
              content={Labels.ratings.No_Dupr_Account}
              style={[styles.rateYourSelfHeader, styles.marginBottom8]}
            />
            <Text
              content={Labels.ratings.Rate_Yourself_Sub_Heading}
              links={[
                {
                  text: Labels.ratings.Here,
                  onPress: () =>
                    navigate(DUPR_CONNECTION, {
                      uri: Links.Dupr_Url,
                    }),
                  style: { color: Color.arcticLime },
                },
              ]}
              style={[globalStyles.secondaryText, styles.marginBottom12]}
            />
          </View>
        </ScrollView>
        <OnboardingFooter
          role={ButtonRole.default}
          onBackPress={() => goBack()}
          onNextPress={() => (ButtonRole.primary ? redirectToNextScreen : null)}
        />
      </View>
    </CommonSafeAreaView>
  );
};
export default ProfileRating;
