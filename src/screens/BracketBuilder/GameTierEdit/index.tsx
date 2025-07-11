import { ScrollView, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack, push } from '@utils/navUtils';
import Text from '@components/Text';
import {
  ButtonRole,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
} from '@constants/common';
import Button from '@components/Button';
import { t } from 'i18next';
import { useRoute } from '@react-navigation/native';
import { Labels } from '@constants/labels';
import CustomeDropDown from '@components/CustomeDropDown';
import { hoursData, minutesData } from '../../../data/DummyDataList';
import { useState } from 'react';
import BlueInfoIcon from '@assets/images/blueInfoIcon';
import { PencilCircleIcon } from '@assets/images';
import { GAME_INVITE_PLAYER, GAME_PLAYER_EDIT } from '@constants/screens';

const GameTierEdit = () => {
  const route = useRoute();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [selectedHour, setSelectedHour] = useState();
  const [selectedMinute, setSelectedMinute] = useState();

  const { heading = Labels.common.tier1 } = route.params as {
    heading: string;
  };

  const handleContinue = () => {
    push(GAME_INVITE_PLAYER, {
      heading: heading,
    });
  };

  const handlePlayerEdit = () => {
    push(GAME_PLAYER_EDIT, {
      heading: heading,
    });
  };

  return (
    <CommonSafeAreaView style={styles.safeAreaStyles}>
      {/* TODO:  SOME TEXT AND VALUES ARE STATIC AS OF NOW BECAUSE API IS NOT PREPARED WILL CHANGE ONCE WE HAVE THE RESPONSE FROM API*/}
      <Header
        title="Buttons.BACK"
        goBack={goBack}
        rightElement={
          <PencilCircleIcon
            rectFill={theme.colors.primary}
            pathStroke={theme.colors.background}
          />
        }
        onPressRightText={handlePlayerEdit}
      />
      <ScrollView>
        <View style={styles.parentContainerStyle}>
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content="Sat, Nov 15"
            style={styles.eventNametext}
          />
          <Text
            fontFamily={Fonts.workSansSemiBold}
            fontSize={FontSizes.fontMedium3}
            content={heading}
            style={[styles.eventNametext, styles.marginBottomSmall]}
          />
          <View style={styles.gameInfoView}>
            <BlueInfoIcon />
            <Text
              content={'Labels.scramble.editTierInfo'}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              style={styles.infoText}
            />
          </View>
          <View style={styles.automationContainer}>
            <View style={styles.flex1}>
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                content={'Labels.scramble.hours'}
                style={styles.marginBottomMedium1}
              />

              <CustomeDropDown
                data={hoursData}
                value={selectedHour}
                setValue={setSelectedHour}
                placeholder={t('Labels.setStatus.Select')}
                dropDownStyle={[styles.boxDropdown]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
              />
            </View>
            <View style={[styles.flex1, styles.marginLeftMedium1]}>
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                content={'Labels.scramble.minutes'}
                style={styles.marginBottomMedium1}
              />
              <CustomeDropDown
                data={minutesData}
                value={selectedMinute}
                setValue={setSelectedMinute}
                placeholder={t('Labels.setStatus.Select')}
                dropDownStyle={[styles.boxDropdown]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.placeholderStyle}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.bottomButtonsWrapper}>
        <Button
          activeOpacity={Opacity.opacity7}
          width={Percentages.hundred}
          onPress={() => handleContinue()}
          role={ButtonRole.primary}
          disabled={!selectedHour || !selectedMinute}
          title="Buttons.SAVE"
          titleStyle={styles.buttonText}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default GameTierEdit;
