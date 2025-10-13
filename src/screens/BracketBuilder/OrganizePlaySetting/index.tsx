import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import {
  ButtonRole,
  Color,
  CountInt,
  FontSizes,
  Fonts,
  Length,
} from '@constants/common';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, replace } from '@utils/navUtils';
import ToggleSwitch from '@components/ToggleSwitch';
import CustomeDropDown from '@components/CustomeDropDown';
import { useTranslation } from 'react-i18next';
import { useRoute } from '@react-navigation/native';
import { BracketBuilderEnum, Status } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyle } from './styles';
import {
  bracketFormatList,
  kotcDuprBracketTypeData,
  roundRobinBracketTypeDummyData,
} from '../../../data/DummyDataList';
import { ScoreFormatOption } from '../Scramble/BasicInfo/types';
import useGetBracketLookupField from '@redux/hooks/useGetBracketLookupField';
import useOrganizePlaySetting from '@redux/hooks/useOrganizePlaySetting';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  ORGANIZE_PLAY_SETTING,
  PICKUP_CREATED_GAMES,
} from '@constants/screens';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { getSingleGameDayDetails } from '@redux/reducers/bracketsSlice';
import { GameDayTypeProps } from '../types';
import { RadioUnseleted } from '@assets/images';
import SelectedRadioIcon from '@assets/images/selectedRadioIcon';

const OrganizePlaySetting = ({ }) => {
  const { t } = useTranslation();
  const scrollViewRef = useRef<ScrollView>(null);
  const { theme } = useTheme();
  const styles = createStyle(theme);
  const route = useRoute();
  const { gameId, gameDayId, gameFormatId, isEdit } = route.params || {};
  const dispatch = useDispatch<AppDispatch>();

  const [bracketFormat, setBracketFormat] = useState<string | number>(
    gameFormatId,
  );
  const [bracketType, setBracketType] = useState<string | number>(
    bracketFormat == CountInt.count1 ? CountInt.count7 : '',
  );
  const [isPlayOff, setIsPlayOff] = useState(false);
  const [allowToEditScore, setAllowToEditScore] = useState<boolean>(false);
  const [countRating, setCountRating] = useState(
    bracketFormat === CountInt.count4,
  );
  const [activeGameDayData, setActiveGameDayData] = useState<GameDayTypeProps>();
  const [allScoreFormat, setAllScoreFormat] = useState<ScoreFormatOption[]>([]);
  const [selectedPartnerOption, setSelectedPartnerOption] = useState<String>(BracketBuilderEnum.CHANGE_PARTNER);
  const [selectedScoreFormat, setSelectedScoreFormat] = useState<
    number | string
  >('');
  const { getScoreFormatsList, scoreFormat } = useGetBracketLookupField();
  const { organizePlaySettingCall, loading } = useOrganizePlaySetting();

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

  useEffect(() => {
    if (isEdit) {
      _handleSingleGameDayDetails(gameDayId, gameId);
    }
  }, [isEdit])

  useEffect(() => {
    if (isEdit && activeGameDayData) {
      setBracketFormat(activeGameDayData?.GameFormatId)
      setSelectedScoreFormat(String(activeGameDayData?.ScoreFormatID))
      setBracketType(activeGameDayData?.player_group_id == CountInt.count3 ? CountInt.count999 : activeGameDayData?.FormatID == CountInt.count1 ? CountInt.count7 : activeGameDayData?.FormatID)
      setAllowToEditScore(activeGameDayData?.allow_players_to_enter_score)
      setSelectedPartnerOption(activeGameDayData?.FormatID == CountInt.count1 ? BracketBuilderEnum.SAME_PARTNER : BracketBuilderEnum.CHANGE_PARTNER)
    }
  }, [isEdit, activeGameDayData])

  useEffect(() => {
    if (bracketFormat == CountInt.count4 || activeGameDayData?.CountInDuprRatings) {
      setCountRating(true)
    } else {
      setCountRating(false)
    }
  }, [bracketFormat, activeGameDayData])

  const _handleSingleGameDayDetails = useCallback(
    (game_day_id: string, game_id: string) => {
      dispatch(
        getSingleGameDayDetails({
          gameDayId: game_day_id,
          gameId: game_id,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            let response = res.payload as GameDayTypeProps;
            setActiveGameDayData(response);
          }
        })
        .finally(() => { });
    },
    [dispatch],
  );

  const checkNextButton = () =>
    hasAllRequiredFields() ? ButtonRole.primary : ButtonRole.default;

  const hasAllRequiredFields = () => {
    if (!bracketFormat) return false;
    if (bracketFormat === CountInt.count1) {
      return true;
    }
    return !!bracketType;
  };

  const checkFormatId = () => {
    if (bracketFormat == CountInt.count1) {
      return CountInt.count7
    } else if (bracketType == CountInt.count999 || bracketType == CountInt.count7) {
      if (selectedPartnerOption === BracketBuilderEnum.CHANGE_PARTNER) {
        return CountInt.count7
      } else {
        return CountInt.count1
      }
    } else {
      return parseInt(bracketType)
    }
  }

  const onClickNext = async () => {
    const data = {
      uuid: gameDayId, // Game day id
      pickup_game_uuid: gameId, // game id
      bracket_format_id:
        bracketFormat == CountInt.count1 || bracketFormat == CountInt.count2
          ? CountInt.count4
          : bracketFormat == CountInt.count3
            ? CountInt.count8
            : CountInt.count9,
      game_format_id: bracketFormat,
      format_id: checkFormatId(),
      score_format_id: parseInt(selectedScoreFormat),
      playoff_format: isPlayOff,
      allow_players_to_enter_score: allowToEditScore,
      count_in_dupr_ratings: countRating,
      player_group_id: bracketType === CountInt.count999 ? CountInt.count3 : CountInt.count4
    };
    const response = await organizePlaySettingCall(gameDayId, data);
    if (response) {
      replace(PICKUP_CREATED_GAMES, {
        gameId: gameId,
        isOrganiser: true,
        gameFormatId: gameFormatId,
        gameDayId: gameDayId,
        routeFrom: ORGANIZE_PLAY_SETTING,
      });
    }
  };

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
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading} />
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
            setValue={(val) => { setBracketFormat(val), setBracketType("") }}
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

          {((bracketType == CountInt.count7 || bracketType == CountInt.count999) && bracketFormat != CountInt.count1) &&
            <>
              <Text
                content={'Labels.brackets.partnerOptions'}
                style={styles.inputLabel}
              />
              <View style={styles.marginLMedium3}>
                <TouchableOpacity
                  onPress={() => setSelectedPartnerOption(BracketBuilderEnum.CHANGE_PARTNER)}
                  style={styles.rowFlexSpace}>
                  <Text
                    content={'Labels.brackets.changePartners'}
                    style={styles.inputLabel}
                  />
                  {selectedPartnerOption === BracketBuilderEnum.CHANGE_PARTNER ?
                    <SelectedRadioIcon />
                    :
                    <RadioUnseleted fillColor={Color.lightGrey} />
                  }
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setSelectedPartnerOption(BracketBuilderEnum.SAME_PARTNER)}
                  style={styles.rowFlexSpace}>
                  <Text
                    content={'Labels.brackets.samePartner'}
                    style={styles.inputLabel}
                  />
                  {selectedPartnerOption === BracketBuilderEnum.SAME_PARTNER ?
                    <SelectedRadioIcon />
                    :
                    <RadioUnseleted fillColor={Color.lightGrey} />
                  }
                </TouchableOpacity>
              </View>

            </>
          }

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

          {/* This is for phase 2 */}
          {/* <View style={styles.toggleContainer}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.playoff'}
            />
            <ToggleSwitch
              isToggled={isPlayOff}
              onChangeToggle={onPlayoffToggle}
            />
          </View> */}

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
            onNextPress={() => onClickNext()}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default OrganizePlaySetting;
