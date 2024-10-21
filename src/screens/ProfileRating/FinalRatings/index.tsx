import React from 'react';
import { FlatList, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, Steps } from '@constants/common';
import ProgressView from '@components/ProgressView';
import { styles } from './styles';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Labels } from '@constants/labels';
import DuprRatingCard from '../DuprRatingCard';
import RatingsInfo from '../RatingsInfo';
import { MY_ACCOUNT, PROFILE_SET_LOCATION } from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';
import usePostRatings from '@redux/hooks/usePostRatings';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useRoute } from '@react-navigation/native';
import Header from '@components/Header';

const FinalRatings = () => {
  const route = useRoute();
  const { from } = route?.params;

  const { loading } = usePostRatings();

  const handlePress = () => navigate(PROFILE_SET_LOCATION);

  const renderHeader = () => (
    <>
      <View>
        {from !== MY_ACCOUNT ? (
          <ProgressView step={Steps.Step5} totalSteps={Steps.Step8} />
        ) : (
          <Header title={'Labels.ratings.Dupr'} goBack={goBack} />
        )}
      </View>
      <TextWrapper>
        <Text
          content={'Labels.ratings.Rating_Header_Success'}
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
      role={ButtonRole.primary}
    />
  );

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          {loading ? (
            <ActivityIndicatorComponent visible={loading} />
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
                {from !== MY_ACCOUNT ? renderFooter() : null}
              </View>
            </>
          )}
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default FinalRatings;
