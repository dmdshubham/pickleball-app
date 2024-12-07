import React from 'react';
import { FlatList, SafeAreaView, View } from 'react-native';
import globalStyles from '@styles/globalStyles';
import TextWrapper from '@components/TextWrapper';
import { ButtonRole, Color, Percentages, Steps } from '@constants/common';
import ProgressView from '@components/ProgressView';
import { styles } from './styles';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { Labels } from '@constants/labels';
import DuprRatingCard from '../DuprRatingCard';
import RatingsInfo from '../RatingsInfo';
import { MY_ACCOUNT, PROFILE_SET_LOCATION } from '@constants/screens';
import { goBack, navigate, pop } from '@utils/navUtils';
import usePostRatings from '@redux/hooks/usePostRatings';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useRoute } from '@react-navigation/native';
import Header from '@components/Header';
import Button from '@components/Button';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';

const FinalRatings = () => {
  const route = useRoute();
  const { from } = route?.params;

  const { loading } = usePostRatings();
  const { clearUserRatingsData } = useGetUserRatings();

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
          style={[globalStyles.primaryText, styles.padding24]}
        />
      </TextWrapper>
      <View style={styles.padding24}><DuprRatingCard /></View>
    </>
  );

  const renderFooter = () => (
    <OnboardingFooter
      onBackPress={() => goBack()}
      onNextPress={() => handlePress()}
      role={ButtonRole.primary}
    />
  );

  const disconnectDupr = () =>{
    clearUserRatingsData();
    pop();
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          {loading ? (
            <ActivityIndicatorComponent visible={loading} />
          ) : (
            <>
              {renderHeader()}
              <FlatList
                data={[]}
                renderItem={null}             
                ListEmptyComponent={<RatingsInfo />}
                contentContainerStyle={styles.scrollViewContent}
              />
              {from !== MY_ACCOUNT ?
                <View style={[globalStyles.footer, styles.footerBg]}>
                  {renderFooter()}
                </View>
                : null}
              <View style={styles.disconnectDupr}>
                <Button
                  onPress={() => disconnectDupr()}
                  width={Percentages.percent85}
                  title={'Labels.ratings.Disconnect_Dupr'}
                  role={ButtonRole.transparentContainerYellow}
                  color={Color.white}
                />
              </View>
            </>
          )}
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default FinalRatings;
