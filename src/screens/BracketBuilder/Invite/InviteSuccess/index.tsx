import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import CheckYello from '@assets/images/checkYellow';
import ImageBackground from '@components/ImageBackground';
import { Buttons } from '@constants/labels';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useRoute } from '@react-navigation/native';
import { pop } from '@utils/navUtils';
import React from 'react';
import { FlatList, View } from 'react-native';
import { INVITE_SUCCESS } from '../../../../assets/images';
import Button from '../../../../components/Button';
import Text from '../../../../components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  Opacity,
  Percentages,
} from '../../../../constants/common';
import * as screens from '../../../../constants/screens';
import globalStyles from '../../../../styles/globalStyles';
import { invitedList, RouteParams } from '../types';
import { styles } from './styles';
import { useDispatch } from 'react-redux';
import { setActivePlayerTypeIndex } from '@redux/reducers/inviteToGameSlice';

const InviteSuccess = () => {
  const route = useRoute();
  const userProps = useUserTrackingProps();
  const dispatch = useDispatch();
  const { inviteMemberList = [] } = route?.params as RouteParams;
  const handleViewGame = () => {
    dispatch(setActivePlayerTypeIndex(CountInt.count3));
    pop(2);
    amplitudeTrackEvent(amplitudeEvents.VIEW_GAME, userProps, {
      screenName: screens.GAME_INVITE_SUCCESS,
    });
  };

  const renderList = ({ item }: { item: invitedList }) => (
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
          <FlatList
            data={inviteMemberList}
            renderItem={renderList}
            keyExtractor={(_, index) => index.toString()}
            scrollEnabled={true}
            showsVerticalScrollIndicator={false}
          />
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
