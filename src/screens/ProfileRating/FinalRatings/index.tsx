import React from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
import { useSelector } from 'react-redux';
import { PROFILE_SET_LOCATION } from '@constants/screens';
import { goBack, navigate } from '@utils/navUtils';

const FinalRatings = () => {
  const duprData = useSelector(state => state.reducer.duprSlice);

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
      onNextPress={() => navigate(PROFILE_SET_LOCATION)}
      role={duprData.duprId ? ButtonRole.primary : ButtonRole.default}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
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
      </View>
    </SafeAreaView>
  );
};

export default FinalRatings;
