import React from 'react';
import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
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

const FinalRatings = () => {
  const navigation = useNavigation();
  const duprData = useSelector(state => state.reducer.duprSlice);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.padding24}>
        <ProgressView step={Steps.Step5} totalSteps={Steps.Step8} />
      </View>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollViewContent}>
        <TextWrapper>
          <Text
            content={Labels.ratings.Rating_Header}
            style={globalStyles.primaryText}
          />
        </TextWrapper>
        <DuprRatingCard />
        <RatingsInfo />
      </ScrollView>
      <View style={[globalStyles.footer, styles.footerBg]}>
        <OnboardingFooter
          onBackPress={() => navigation.goBack()}
          onNextPress={() => navigation.navigate(PROFILE_SET_LOCATION)}
          role={duprData.duprId ? ButtonRole.primary : ButtonRole.default}
        />
      </View>
    </SafeAreaView>
  );
};

export default FinalRatings;
