import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import CheckYello from '@assets/images/checkYellow';
import ImageBackground from '@components/ImageBackground';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { pop } from '@utils/navUtils';
import React from 'react';
import { View } from 'react-native';
import { INVITE_SUCCESS } from '../../../../assets/images';
import Button from '../../../../components/Button';
import Text from '../../../../components/Text';
import {
  ButtonRole,
  Color,
  Opacity,
  Percentages,
} from '../../../../constants/common';
import * as screens from '../../../../constants/screens';
import globalStyles from '../../../../styles/globalStyles';
import { styles } from './styles';
import { Buttons } from '@constants/labels';
import { useRoute } from '@react-navigation/native';
import { invitedList, RouteParams } from '../types';

const InviteSuccess = () => {
  const route = useRoute();
  const userProps = useUserTrackingProps();
  const { inviteMemberList = [] } = route?.params as RouteParams;

  const handleViewGame = () => {
    pop(2);
    amplitudeTrackEvent(amplitudeEvents.VIEW_GAME, userProps, {
      screenName: screens.GAME_INVITE_SUCCESS,
    });
  };

  const renderList = (item: invitedList) => (
    <View style={styles.inviteName} key={item.uuid}>
      <CheckYello />
      <Text
        content={
          item?.group_name
            ? item.group_name
            : item.first_name + ' ' + item.last_name
        }
        style={[globalStyles.subHeading, styles.name]}
      />
    </View>
  );

  return (
    <ImageBackground
      image={INVITE_SUCCESS}
      startShadow={Opacity.opacity1}
      shadow={Opacity.opacity10}>
      <View style={styles.container}>
        <Text
          content={'Labels.gameInvite.InviteSent'}
          style={globalStyles.primaryText}
        />
        <View style={styles.listContainer}>
          {inviteMemberList.map(renderList)}
        </View>
        <View style={styles.btnContainer}>
          <Button
            onPress={handleViewGame}
            width={Percentages.hundred}
            color={Color.chineseBlack}
            title={Buttons.CONTINUE}
            role={ButtonRole.primary}
          />
        </View>
      </View>
    </ImageBackground>
  );
};

export default InviteSuccess;
