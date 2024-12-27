import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { FontSizes, Fonts, Spacing } from '@constants/common';
import { styles } from './styles';
import Text from '@components/Text';
import Input from '@components/TextInput';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack, navigate } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ToggleSwitch from '@components/ToggleSwitch';
import {
  scrambleFromDummyData,
  scrambleToDummyData,
  scrambleTypeDummyData,
} from '../../../../data/DummyDataList';
import CustomeDropDown from '@components/CustomeDropDown';
import { useTranslation } from 'react-i18next';
import { ADD_PLAYEERS } from '@constants/screens';

const ScrambleBasicinfo = ({}) => {
  const { t } = useTranslation();
  const [eventName, setEventName] = useState('');
  const [scrambleType, setScrambleType] = useState('');
  const [isWaitingList, setIsWaitingList] = useState(false);
  const [isPlayOff, setIsPlayOff] = useState(false);
  const [isPrivet, setIsPrivet] = useState(false);
  const [countRating, setCountRating] = useState(false);
  const [fromValue, setFromValue] = useState('');
  const [toValue, setToValue] = useState('');
  const [repeatValue, setRepeatValue] = useState('');

  const checkNextButton = () => {};

  const onClickNext = () => {
    navigate(ADD_PLAYEERS);
  };

  const onWaitingListToggle = (isEnabled: boolean) => {
    setIsWaitingList(isEnabled);
  };
  const onPlayoffToggle = (isEnabled: boolean) => {
    setIsPlayOff(isEnabled);
  };
  const onPrivetToggle = (isEnabled: boolean) => {
    setIsPrivet(isEnabled);
  };
  const onCountRatingToggle = (isEnabled: boolean) => {
    setCountRating(isEnabled);
  };

  return (
    <CommonSafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            content={'Labels.scramble.scrambleTitle'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge4}
            style={styles.setLoc}
          />
          <Text
            content={'Labels.scramble.scrambleInfoDesc'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            style={styles.setDesc}
          />

          <View style={styles.inputContainerStyle}>
            <Input
              value={eventName}
              onChangeText={value => setEventName(value)}
              placeholder={'Labels.scramble.enterEventName'}
              label={'Labels.scramble.eventName'}
              containerStyle={styles.innerInputStyle}
            />
          </View>

          <Text content={'Labels.scramble.type'} style={styles.label} />

          <CustomeDropDown
            data={scrambleTypeDummyData}
            value={scrambleType}
            setValue={setScrambleType}
            placeholder={t('Labels.scramble.any')}
          />

          <Text
            content={'Labels.scramble.ageRange'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <View style={styles.rowFlex}>
            <View>
              <Text
                content={'Labels.scramble.from'}
                style={[styles.label, styles.marginBottomSmall3]}
              />

              <CustomeDropDown
                data={scrambleFromDummyData}
                value={fromValue}
                setValue={setFromValue}
                dropDownStyle={{ width: Spacing.spacing100 }}
                placeholder={t('Labels.scramble.any')}
              />
            </View>
            <View>
              <Text
                content={'Labels.scramble.to'}
                style={[
                  styles.label,
                  styles.marginBottomSmall3,
                  { marginLeft: 20 },
                ]}
              />
              <CustomeDropDown
                data={scrambleToDummyData}
                value={toValue}
                setValue={setToValue}
                dropDownStyle={{
                  width: Spacing.spacing100,
                  marginLeft: Spacing.large2,
                }}
                placeholder={t('Labels.scramble.any')}
              />
            </View>
          </View>

          <Text
            content={'Labels.scramble.ratingRange'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <View style={styles.rowFlex}>
            <View>
              <Text
                content={'Labels.scramble.from'}
                style={[styles.label, styles.marginBottomSmall3]}
              />

              <CustomeDropDown
                data={scrambleFromDummyData}
                value={fromValue}
                setValue={setFromValue}
                dropDownStyle={{ width: Spacing.spacing100 }}
                placeholder={t('Labels.scramble.any')}
              />
            </View>
            <View>
              <Text
                content={'Labels.scramble.to'}
                style={[
                  styles.label,
                  styles.marginBottomSmall3,
                  { marginLeft: Spacing.large2 },
                ]}
              />
              <CustomeDropDown
                data={scrambleToDummyData}
                value={toValue}
                setValue={setToValue}
                dropDownStyle={{
                  width: Spacing.spacing100,
                  marginLeft: Spacing.large2,
                }}
                placeholder={t('Labels.scramble.any')}
              />
            </View>
          </View>

          <Text
            content={'Labels.scramble.scoreFormat'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <CustomeDropDown
            data={scrambleTypeDummyData}
            value={scrambleType}
            setValue={setScrambleType}
            placeholder={t('Labels.scramble.scoreFormatPlaceholder')}
          />

          <Text
            content={'Labels.scramble.maxPlayers'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <CustomeDropDown
            data={scrambleTypeDummyData}
            value={scrambleType}
            setValue={setScrambleType}
            placeholder={t('Labels.scramble.unlimited')}
          />

          <Text
            content={'Labels.scramble.dateTime'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <Text
            content={'Labels.scramble.repeat'}
            style={[styles.label, styles.marginBottomSmall3]}
          />

          <CustomeDropDown
            data={scrambleTypeDummyData}
            value={repeatValue}
            setValue={setRepeatValue}
            placeholder={t('Labels.scramble.never')}
          />

          <View style={[styles.toggleContainer, styles.paddingVerticalLarge1]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.waitingList'}
            />
            <ToggleSwitch onChangeToggle={onWaitingListToggle} />
          </View>

          <View style={[styles.toggleContainer, styles.paddingVerticalLarge1]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.playoff'}
            />
            <ToggleSwitch onChangeToggle={onPlayoffToggle} />
          </View>
          <View style={[styles.toggleContainer, styles.paddingVerticalLarge1]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.setPrivate'}
            />
            <ToggleSwitch onChangeToggle={onPrivetToggle} />
          </View>
          <View style={[styles.toggleContainer, styles.paddingVerticalLarge1]}>
            <Text
              style={styles.normalText}
              content={'Labels.scramble.countDuprRating'}
            />
            <ToggleSwitch onChangeToggle={onCountRatingToggle} />
          </View>
        </ScrollView>
        <View style={styles.footerBg}>
          <OnboardingFooter
            style={styles.footerStyle}
            coverFullWidth={true}
            backTitle={'Buttons.CANCEL'}
            nextTitle={'Buttons.NEXT'}
            role={checkNextButton()}
            onBackPress={() => goBack()}
            onNextPress={onClickNext}
            //   isNextDisable={isButtonDisabled}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default ScrambleBasicinfo;
