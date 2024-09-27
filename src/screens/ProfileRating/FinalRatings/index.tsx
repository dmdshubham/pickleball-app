import React from 'react';
import { FlatList, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, Color, Steps } from '@constants/common';
import ProgressView from '@components/ProgressView';
import { styles } from './styles';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Labels } from '@constants/labels';
import DuprRatingCard from '../DuprRatingCard';
import RatingsInfo from '../RatingsInfo';
import { useSelector } from 'react-redux';
import { PROFILE_SET_LOCATION } from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';
import usePostRatings from '@redux/hooks/usePostRatings';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const FinalRatings = () => {
  const duprData = useSelector(state => state.reducer.duprSlice);
  const userRatings = useSelector(state => state.reducer.getUserRatingsApi);

  const { loading, sendRatings } = usePostRatings();

  const NO_RATING = 'NR';

  const handlePress = () => {
    const ratingData = {
      dupr_id: userRatings?.dupr_id,
      id: userRatings?.id,
      refresh_token: userRatings?.refreshToken,
      user_token: userRatings?.userToken,
      default_rating: Labels.ratings.Singles,
      doubles: userRatings?.doubles === NO_RATING ? 0 : userRatings?.doubles,
      doubles_provisional: userRatings?.doublesProvisional,
      doubles_verified:
        userRatings?.doublesVerified === NO_RATING
          ? 0
          : userRatings?.doublesVerified,
      singles: userRatings?.singles === NO_RATING ? 0 : userRatings?.singles,
      singles_provisional: userRatings?.singlesProvisional,
      singles_verified:
        userRatings?.singlesVerified === NO_RATING
          ? 0
          : userRatings?.singlesVerified,
    };
    sendRatings(ratingData).then(() => navigate(PROFILE_SET_LOCATION));
  };

  const renderHeader = () => (
    <>
      <View>
        <ProgressView step={Steps.Step5} totalSteps={Steps.Step8} />
      </View>
      <TextWrapper>
        <Text
          content={Labels.ratings.Rating_Header}
          style={globalStyles.primaryText}
        />
      </TextWrapper>
      <DuprRatingCard />
    </>
  );

  const renderFooter = () => (
    <OnboardingFooter
      onBackPress={() => goBack()}
      onNextPress={() => handlePress()}
      role={userRatings.duprId ? ButtonRole.primary : ButtonRole.default}
    />
  );

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          {loading ? (
            <ActivityIndicatorComponent
              size="large"
              color={Color.white}
              visible={loading}
            />
          ) : (
            <>
              <FlatList
                data={[]}
                renderItem={null}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={<RatingsInfo />}
                contentContainerStyle={styles.scrollViewContent}
              />
              <View style={[globalStyles.footer, styles.footerBg]}>
                {renderFooter()}
              </View>
            </>
          )}
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default FinalRatings;
