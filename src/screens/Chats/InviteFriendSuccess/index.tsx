import React from 'react';
import { View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

import Text from '@components/Text';
import { ButtonRole, Color, Opacity } from '@constants/common';
import { navigate } from '@utils/navUtils';
import ImageBackground from '@components/ImageBackground';
import CheckYello from '@assets/images/checkYellow';
import Button from '@components/Button';
import * as screens from '@constants/screens';
import globalStyles from '../../../styles/globalStyles';
import { inviteSuccessStyles } from './styles';
import { BG_IMAGE } from '../../../assets/images';
import { RootStackParamList } from '../../../types/navigationTypes';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

type InviteFriendScreenProps = RouteProp<
  RootStackParamList,
  'InviteFriendSuccess'
>;

const InviteFriendSuccess = () => {
  const route = useRoute<InviteFriendScreenProps>();
  const { inviteContactList } = route?.params;
  const userProps = useUserTrackingProps();

  const _handleContinueButton = () => {
    navigate(screens.FRIEND_LIST);
    amplitudeTrackEvent(amplitudeEvents.CONTINUE, userProps, {
      screenName: screens.INVITE_FRIEND_SUCCESS,
    });
  };

  return (
    <ImageBackground
      image={BG_IMAGE}
      startShadow={Opacity.opacity1}
      shadow={Opacity.opacity6}>
      <View style={inviteSuccessStyles.container}>
        <View style={inviteSuccessStyles.modalView}>
          <Text
            content={'Labels.gameInvite.InviteSent'}
            style={globalStyles.primaryText}
          />
          <View style={inviteSuccessStyles.listContainer}>
            {inviteContactList &&
              inviteContactList?.map((item, index) => (
                <View style={inviteSuccessStyles.inviteName} key={index}>
                  <CheckYello />
                  <Text
                    content={item?.name}
                    style={[globalStyles.subHeading, inviteSuccessStyles.name]}
                  />
                </View>
              ))}
          </View>
        </View>
        <Button
          onPress={_handleContinueButton}
          color={Color.chineseBlack}
          title={'Buttons.CONTINUE'}
          role={ButtonRole.primary}
          style={inviteSuccessStyles.continueButton}
        />
      </View>
    </ImageBackground>
  );
};

export default InviteFriendSuccess;
