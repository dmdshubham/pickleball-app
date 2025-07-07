import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Buttons } from '@constants/labels';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { setActivePlayerTypeIndex } from '@redux/reducers/inviteToGameSlice';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, pop } from '@utils/navUtils';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { ArrowLeft, ArrowRight } from '../../../../assets/images';
import Button from '../../../../components/Button';
import Text from '../../../../components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  FontWeight,
  Percentages,
} from '../../../../constants/common';
import * as screens from '../../../../constants/screens';
import globalStyles from '../../../../styles/globalStyles';
import { createStyles } from './styles';

const InviteSuccess = () => {
  const userProps = useUserTrackingProps();
  const dispatch = useDispatch();
  const handleViewGame = () => {
    dispatch(setActivePlayerTypeIndex(CountInt.count3));
    pop(2);
    amplitudeTrackEvent(amplitudeEvents.VIEW_GAME, userProps, {
      screenName: screens.GAME_INVITE_SUCCESS,
    });
  };

  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <CommonSafeAreaView>
      <TouchableOpacity style={styles.subContainer} onPress={goBack}>
        <ArrowLeft
          color={theme.dark ? Color.white : Color.black}
          style={globalStyles.marginRight12}
        />
      </TouchableOpacity>

      <View style={styles.container}>
        <Text
          content={'Labels.gameInvite.NiceWork'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge2}
          fontWeight={FontWeight.semiBold}
        />
        <Text
          content={'Labels.gameInvite.YourGameHasBeenCreated'}
          fontFamily={Fonts.interRegular}
          fontSize={FontSizes.fontMedium1}
        />
        <View style={styles.btnContainer}>
          <Button
            onPress={handleViewGame}
            width={Percentages.hundred}
            title={Buttons.GO_TO_YOUR_GAME}
            role={ButtonRole.primary}
            rightImageComponent={<ArrowRight />}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default InviteSuccess;
