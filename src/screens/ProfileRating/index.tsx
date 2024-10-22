import React from 'react';
import { ScrollView, View } from 'react-native';
import Text from '../../components/Text';
import { Buttons, Labels } from '../../constants/labels';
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
import { NoRatings } from '@assets/images';
import { useTranslation } from 'react-i18next';

const ProfileRating = () => {
  const redirectToNextScreen = () => navigate(PROFILE_SET_LOCATION);

  const handleConnectToDupr = () => {
    navigate(DUPR_CONNECTION, {
      title: Labels.ratings.Dupr,
      rightText: Labels.ratings.Help,
    });
  };
  const { t } = useTranslation();
  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.padding24}>
          <ProgressView step={Steps.Step5} totalSteps={Steps.Step8} />
        </View>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.scrollViewInnerContent}>
            <Text
              content={'Labels.ratings.Rating_Header'}
              style={globalStyles.primaryText}
            />
            <View style={styles.duprView}>
              <View>
                <Dupr />
                <Text
                  content={t('Labels.ratings.Powered_By_DUPR')}
                  style={globalStyles.smallText}
                  links={[
                    {
                      text: t('Labels.ratings.Dupr'),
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
                  content={'Labels.ratings.DUPR_Rating'}
                  style={globalStyles.header2}
                />
                <Text
                  content={'Labels.ratings.No_DUPR_Ratings'}
                  style={[globalStyles.secondaryText, styles.noRatingTxt]}
                />
                <Button
                  title={'Labels.ratings.Connect_My_DUPR'}
                  role={ButtonRole.duprConnectButton}
                  color={Color.white}
                  onPress={handleConnectToDupr}
                />
              </View>
            </View>
            <Button
              onPress={handleConnectToDupr}
              title={'Buttons.CREATE_DUP_ACCOUNT'}
              role={ButtonRole.primary}
              color={Color.white}
            />
            <Button
              onPress={redirectToNextScreen}
              title={'Buttons.DONT_HAVE_DUPR'}
              role={ButtonRole.transparentContainerYellow}
              color={Color.white}
              style={globalStyles.marginTop16}
            />
            <View
              style={{
                justifyContent: 'center',
                padding: 24,
                alignItems: 'center',
              }}>
              <NoRatings />
            </View>
          </View>
        </ScrollView>
        <OnboardingFooter
          role={ButtonRole.primary}
          onBackPress={() => goBack()}
          onNextPress={() => redirectToNextScreen()}
        />
      </View>
    </CommonSafeAreaView>
  );
};
export default ProfileRating;
