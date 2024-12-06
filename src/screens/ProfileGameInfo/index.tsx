import React, { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { GAME_INFO, PROFILE_GAME_INFO, PROFILE_SET_LOCATION } from '@constants/screens';
import Text from '@components/Text';
import { Buttons, Labels } from '@constants/labels';
import { ButtonRole, Fonts, FontSizes, Steps } from '@constants/common';
import OnboardingFooter from '@components/Footer/Onboarding';
import StepHeader from '@components/StepHeader';
import ProgressView from '@components/ProgressView';
import CheckMarkButton from '@components/Button/CheckMarkButton';
import { useGameInfo } from '@redux/hooks/useGameInfo';
import { GameInfoType } from '@enums/ENUM';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Status } from '@enums/ENUM';
import { navigate } from '@utils/navUtils';
import { useSelector } from 'react-redux';
import { useGetGameInfo } from '@redux/hooks/useGetGameInfo';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const ProfileGameInfo = () => {
  const navigation = useNavigation();

  const [activeTooltip, setActiveTooltip] = useState(null);
  const { loading, postGameInfo, gameInfoData } = useGameInfo();
  const [singlesArray, setSinglesArray] = useState([]);
  const [doublesArray, setDoublesArray] = useState([]);
  const [otherArray, setOtherArray] = useState([]);
  const userProps = useUserTrackingProps();

  const { getUserGameInfo, getGameInfoData } = useGetGameInfo();
  const handleQuestionPress = (buttonName: string) =>
    setActiveTooltip(prev => (prev === buttonName ? null : buttonName));

  useEffect(() => {
    getUserGameInfo();
  }, []);

  useEffect(() => {
    if (getGameInfoData) {
      if (getGameInfoData?.Other) {
        setOtherArray(getGameInfoData?.Other);
      }
      if (getGameInfoData?.Doubles) {
        setDoublesArray(getGameInfoData.Doubles);
      }
      if (getGameInfoData?.Singles) {
        setSinglesArray(getGameInfoData.Singles);
      }
    }
  }, [getGameInfoData]);

  useEffect(() => {
    if (gameInfoData === Status.SUCCESS) {
      // TIMEBEING commenting this flow

      // if (userRatings && userRatings?.uuid && userRatings?.uuid.length > 0) {
      //   navigate(PROFILE_RATING_NAVIGATION, {
      //     screen: FINAL_RATINGS,
      //     params: {
      //       from: PROFILE_GAME_INFO,
      //     }
      //   });
      // } else {
      //   navigate(PROFILE_RATING_NAVIGATION);
      // }
      navigate(PROFILE_SET_LOCATION);
    }
  }, [gameInfoData]);

  const nextButtonAction = async () => {
    if (
      singlesArray.length > 0 ||
      doublesArray.length > 0 ||
      otherArray.length > 0
    ) {
      const params = {
        Singles: singlesArray,
        Doubles: doublesArray,
        Other: otherArray,
      };
      await postGameInfo(params);
    }
    amplitudeTrackEvent(amplitudeEvents.NEXT_CLICK, userProps, {
      screenName: PROFILE_GAME_INFO,
    });
  };

  const nextButtonRole = () => {
    if (
      singlesArray.length > 0 ||
      doublesArray.length > 0 ||
      otherArray.length > 0
    ) {
      return ButtonRole.primary;
    } else {
      return ButtonRole.default;
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <ActivityIndicatorComponent visible={loading} />
        <ProgressView step={Steps.Step4} totalSteps={Steps.Step7} />
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <StepHeader
            heading={'Labels.onboarding.Step_Four_Heading'}
            subHeading={'Labels.onboarding.Step_Four_Subheading'}
          />
          <>
            <Text
              content={'Labels.onboarding.Game_Category_Singles'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.sectionLabel}
            />
            <View style={styles.row}>
              <CheckMarkButton
                buttonName={'Buttons.MENS'}
                style={styles.rowButtons}
                type={GameInfoType.SINGLES}
                setSinglesArray={setSinglesArray}
                singlesArray={singlesArray}
                setDoublesArray={setDoublesArray}
                doublesArray={doublesArray}
                setOtherArray={setOtherArray}
                otherArray={otherArray}
              />
              <CheckMarkButton
                buttonName={'Buttons.WOMENS'}
                style={styles.rowButtons}
                type={GameInfoType.SINGLES}
                setSinglesArray={setSinglesArray}
                singlesArray={singlesArray}
                setDoublesArray={setDoublesArray}
                doublesArray={doublesArray}
                setOtherArray={setOtherArray}
                otherArray={otherArray}
              />
            </View>
            <Text
              content={'Labels.onboarding.Game_Category_Doubles'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.sectionLabel}
            />
            <View style={styles.row}>
              <CheckMarkButton
                buttonName={'Buttons.MENS'}
                style={styles.rowButtons}
                type={GameInfoType.DOUBLES}
                setSinglesArray={setSinglesArray}
                singlesArray={singlesArray}
                setDoublesArray={setDoublesArray}
                doublesArray={doublesArray}
                setOtherArray={setOtherArray}
                otherArray={otherArray}
              />
              <CheckMarkButton
                buttonName={'Buttons.WOMENS'}
                style={styles.rowButtons}
                type={GameInfoType.DOUBLES}
                setSinglesArray={setSinglesArray}
                singlesArray={singlesArray}
                setDoublesArray={setDoublesArray}
                doublesArray={doublesArray}
                setOtherArray={setOtherArray}
                otherArray={otherArray}
              />
            </View>
            <View style={styles.marginTopButtons}>
              <CheckMarkButton
                buttonName={'Buttons.MIXED_DOUBLES'}
                style={styles.singleButton}
                showInfo
                activeTooltip={activeTooltip === Buttons.MIXED_DOUBLES}
                dialogContent={'Labels.onboarding.dialogContent'}
                onQuestionPress={() =>
                  handleQuestionPress(Buttons.MIXED_DOUBLES)
                }
                type={GameInfoType.DOUBLES}
                setSinglesArray={setSinglesArray}
                singlesArray={singlesArray}
                setDoublesArray={setDoublesArray}
                doublesArray={doublesArray}
                setOtherArray={setOtherArray}
                otherArray={otherArray}
              />
            </View>
            <CheckMarkButton
              buttonName={'Buttons.CO_ED_DOUBLES'}
              style={styles.singleButton}
              showInfo
              activeTooltip={activeTooltip === Buttons.CO_ED_DOUBLES}
              dialogContent={'Labels.onboarding.dialogContent'}
              onQuestionPress={() => handleQuestionPress(Buttons.CO_ED_DOUBLES)}
              type={GameInfoType.DOUBLES}
              setSinglesArray={setSinglesArray}
              singlesArray={singlesArray}
              setDoublesArray={setDoublesArray}
              doublesArray={doublesArray}
              setOtherArray={setOtherArray}
              otherArray={otherArray}
            />
            <Text
              content={'Labels.onboarding.Game_Category_Other'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.sectionLabel}
            />
            <View style={styles.marginTopButtons}>
              <CheckMarkButton
                buttonName={'Buttons.PRACTICE'}
                style={styles.singleButton}
                showInfo
                activeTooltip={activeTooltip === Buttons.PRACTICE}
                dialogContent={'Labels.onboarding.dialogContent'}
                onQuestionPress={() => handleQuestionPress(Buttons.PRACTICE)}
                type={GameInfoType.OTHER}
                setSinglesArray={setSinglesArray}
                singlesArray={singlesArray}
                setDoublesArray={setDoublesArray}
                doublesArray={doublesArray}
                setOtherArray={setOtherArray}
                otherArray={otherArray}
              />
              <CheckMarkButton
                buttonName={'Buttons.DRILLS'}
                style={styles.singleButton}
                showInfo
                activeTooltip={activeTooltip === Buttons.DRILLS}
                dialogContent={'Labels.onboarding.dialogContent'}
                onQuestionPress={() => handleQuestionPress(Buttons.DRILLS)}
                type={GameInfoType.OTHER}
                setSinglesArray={setSinglesArray}
                singlesArray={singlesArray}
                setDoublesArray={setDoublesArray}
                doublesArray={doublesArray}
                setOtherArray={setOtherArray}
                otherArray={otherArray}
              />
            </View>
          </>
        </ScrollView>
        <View style={styles.footerBg}>
          <OnboardingFooter
            role={nextButtonRole()}
            onBackPress={() => {
              navigation.goBack();
              amplitudeTrackEvent(amplitudeEvents.BACK_CLICK, userProps, {
                screenName: PROFILE_GAME_INFO,
              });
            }}
            onNextPress={() => nextButtonAction()}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ProfileGameInfo;
