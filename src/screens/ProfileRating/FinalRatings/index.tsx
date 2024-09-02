import React from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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

const FinalRatings = () => {
  const duprData = useSelector(state => state.reducer.duprSlice);
  const { loading, sendRatings } = usePostRatings();

  const NO_RATING = 'NR';

  const handlePress = () => {
    const ratingData = {
      dupr_id: duprData?.duprId,
      id: duprData?.id,
      refresh_token: duprData?.refreshToken,
      user_token: duprData?.userToken,
      default_rating: Labels.ratings.Singles,
      doubles: duprData?.stats?.doubles === NO_RATING ? 0 : duprData?.stats.doubles,
      doubles_provisional: duprData?.stats?.doublesProvisional,
      doubles_verified: duprData?.stats?.doublesVerified === NO_RATING ? 0 : duprData?.stats?.doublesVerified,
      singles: duprData?.stats?.singles === NO_RATING ? 0 :duprData?.stats?.singles,
      singles_provisional: duprData?.stats?.singlesProvisional,
      singles_verified: duprData?.stats?.singlesVerified === NO_RATING ? 0 :duprData?.stats?.singlesVerified,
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
      role={duprData.duprId ? ButtonRole.primary : ButtonRole.default}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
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
    </SafeAreaView>
  );
};

export default FinalRatings;
