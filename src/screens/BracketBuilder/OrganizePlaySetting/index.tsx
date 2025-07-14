import React, { useEffect, useRef, useState } from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import {
  ButtonRole,
  CountInt,
  FontSizes,
  Fonts,
  Length,
} from '@constants/common';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack } from '@utils/navUtils';
import ToggleSwitch from '@components/ToggleSwitch';
import CustomeDropDown from '@components/CustomeDropDown';
import { useTranslation } from 'react-i18next';
import { useRoute } from '@react-navigation/native';
import { BracketBuilderEnum } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyle } from './styles';
import {
  bracketFormatList,
  kotcDuprBracketTypeData,
  roundRobinBracketTypeDummyData,
} from '../../../data/DummyDataList';
import { ScoreFormatOption } from '../Scramble/BasicInfo/types';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';

const OrganizePlaySetting = ({}) => {
  const { t } = useTranslation();
  const scrollViewRef = useRef<ScrollView>(null);
  const { theme } = useTheme();
  const styles = createStyle(theme);
  const route = useRoute();

  const [bracketFormat, setBracketFormat] = useState<string | number>(
    CountInt.count0,
  );
  const [bracketType, setBracketType] = useState<string | number>(
    CountInt.count0,
  );
  const [isPlayOff, setIsPlayOff] = useState(false);
  const [allowToEditScore, setAllowToEditScore] = useState<boolean>(false);
  const [countRating, setCountRating] = useState(
    bracketFormat === CountInt.count4,
  );
  const [allScoreFormat, setAllScoreFormat] = useState<ScoreFormatOption[]>([]);
  const [selectedScoreFormat, setSelectedScoreFormat] = useState<
    number | string
  >('');
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();

  useEffect(() => {
    getScoreFormatsList();
  }, []);

  useEffect(() => {
    if (scoreFormat.length > Length.length0) {
      const transformedScoreFormats = scoreFormat.map(
        ({ shorthand, score_format_id }) => ({
          label: shorthand,
          value: score_format_id,
        }),
      );
      setAllScoreFormat(transformedScoreFormats);
      const defaultFormat = scoreFormat.find(
        item => item.shorthand === BracketBuilderEnum.DEFAULT_SCORE,
      );
      if (defaultFormat) {
        setSelectedScoreFormat(defaultFormat.score_format_id);
      }
    }
  }, [scoreFormat]);

  const checkNextButton = () =>
    hasAllRequiredFields() ? ButtonRole.primary : ButtonRole.default;

  const hasAllRequiredFields = () => {
    return true;
  };

  const onClickNext = async (apiType: string) => {};

  const onPlayoffToggle = (isEnabled: boolean) => {
    setIsPlayOff(isEnabled);
  };

  const allowPlayerToScoreToggle = (isEnabled: boolean) => {
    setAllowToEditScore(isEnabled);
  };

  const onCountRatingToggle = (isEnabled: boolean) => {
    setCountRating(isEnabled);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.paddingBottomXxxxLarge2}
          showsVerticalScrollIndicator={false}>
          <Text
            content={'Labels.brackets.detailsOrganizedPlay'}
            fontFamily={Fonts.interRegular}
            fontSize={FontSizes.fontMedium1}
            style={styles.setLoc}
          />

          <Text
            content={'Labels.brackets.bracketFormat'}
            style={styles.inputLabel}
          />
          <CustomeDropDown
            data={bracketFormatList}
            value={bracketFormat}
            setValue={setBracketFormat}
            placeholder={t('Labels.scramble.select')}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
          />

          {bracketFormat != CountInt.count1 ? (
            <>
              <Text
                content={'Labels.scramble.bracketType'}
                style={styles.inputLabel}
              />
              <CustomeDropDown
                data={
                  bracketFormat == CountInt.count4 ||
                  bracketFormat == CountInt.count3
                    ? kotcDuprBracketTypeData
                    : roundRobinBracketTypeDummyData
                }
                value={bracketType}
                setValue={setBracketType}
                placeholder={t('Labels.scramble.select')}
                dropDownStyle={styles.dropDownStyle}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
              />
            </>
          ) : null}

          <Text
            content={'Labels.scramble.scoreFormat'}
            style={styles.inputLabel}
          />

          <CustomeDropDown
            data={allScoreFormat}
            value={selectedScoreFormat}
            setValue={setSelectedScoreFormat}
            placeholder={t('Labels.scramble.scoreFormatPlaceholder')}
            dropDownStyle={styles.dropDownStyle}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.placeholderStyle}
            parentScrollViewRef={scrollViewRef}
          />

          <View style={styles.toggleContainer}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.playoff'}
            />
            <ToggleSwitch
              isToggled={isPlayOff}
              onChangeToggle={onPlayoffToggle}
            />
          </View>

          <View style={styles.toggleContainer}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.allowPlayersToEnterScore'}
            />
            <ToggleSwitch
              isToggled={allowToEditScore}
              onChangeToggle={allowPlayerToScoreToggle}
            />
          </View>

          {bracketFormat !== CountInt.count4 ? (
            <View style={styles.toggleContainer}>
              <Text
                style={styles.normalText}
                content={'Labels.scramble.countDuprRating'}
              />
              <ToggleSwitch
                isToggled={countRating}
                onChangeToggle={onCountRatingToggle}
              />
            </View>
          ) : null}
        </ScrollView>
        <View style={styles.footerBg}>
          <OnboardingFooter
            isNextDisable={!hasAllRequiredFields()}
            style={styles.footerStyle}
            coverFullWidth={true}
            backTitle={'Buttons.CANCEL'}
            nextTitle={'Buttons.CONTINUE'}
            role={checkNextButton()}
            onBackPress={() => goBack()}
            onNextPress={() => {}}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OrganizePlaySetting;
