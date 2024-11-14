import React from 'react';
import { View } from 'react-native';
import Button from '../../components/Button';
import globalStyles from '../../styles/globalStyles';
import Text from '../../components/Text';
import {
  ButtonRole,
  Color,
  Opacity,
  Percentages,
} from '../../constants/common';
import { Buttons, Labels } from '../../constants/labels';
import { INVITE_SUCCESS } from '../../assets/images';
import { styles } from './styles';
import { navigate, pop, popToTop } from '@utils/navUtils';
import ImageBackground from '@components/ImageBackground';
import CheckYello from '@assets/images/checkYellow';
import { useRoute } from '@react-navigation/native';
import * as screens from '../../constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const GameInviteSuccess = () => {
  const route = useRoute();
  const userProps = useUserTrackingProps();
  const { inviteType = Labels.gameInvite.Friends, inviteMemberList = [] } =
    route?.params;

  const inviteMember = () => {
    // navigate(screens.GAME_INVITE)
    popToTop(); // TODO: Need to fix the flow.
    amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
      screenName: screens.GAME_INVITE_SUCCESS,
    });
  };

  const handleViewGame = () => {
    pop(2);
    amplitudeTrackEvent(amplitudeEvents.VIEW_GAME, userProps, {
      screenName: screens.GAME_INVITE_SUCCESS,
    });
  };

  const getButtonTitle = () => {
    // if(inviteType === Labels.gameInvite.Friends)
    //   return Buttons.INVITE_GROUPS
    // return Buttons.INVITE_FRIENDS
    return Buttons.HOME; // TODO: Need to fix the flow.
  };

  const renderNames = (name: string) => (
    <View style={styles.inviteName} key={name}>
      <CheckYello />
      <Text content={name} style={[globalStyles.subHeading, styles.name]} />
    </View>
  );

  return (
    <ImageBackground
      image={INVITE_SUCCESS}
      startShadow={Opacity.opacity1}
      shadow={Opacity.opacity10}>
      <View style={styles.modalView}>
        <Text
          content={'Labels.gameInvite.InviteSent'}
          style={globalStyles.primaryText}
        />
        <View style={styles.listContainer}>
          {inviteMemberList.map(renderNames)}
        </View>
        <View style={styles.btnContainer}>
          <Button
            onPress={inviteMember}
            width={Percentages.percent48}
            title={getButtonTitle()}
            role={ButtonRole.transparentContainerActive}
            color={Color.white}
          />
          <Button
            onPress={handleViewGame}
            width={Percentages.percent48}
            color={Color.chineseBlack}
            title={'Buttons.VIEW_GAME'}
            role={ButtonRole.primary}
          />
        </View>
      </View>
    </ImageBackground>
  );
};

export default GameInviteSuccess;
