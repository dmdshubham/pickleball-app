import React from 'react';
import { ScrollView, View } from 'react-native';
import Button from '../../components/Button';
import globalStyles from '../../styles/globalStyles';
import Text from '../../components/Text';
import {
  ButtonRole,
  Color,
  Opacity,
  Percentages,
} from '../../constants/common';
import { Labels } from '../../constants/labels';
import {
  ArrowRight,
  INVITE_SUCCESS,
  PlusBlack,
  PlusWhite,
} from '../../assets/images';
import { styles } from './styles';
import { navigate, replace } from '@utils/navUtils';
import ImageBackground from '@components/ImageBackground';
import CheckYello from '@assets/images/checkYellow';
import { useRoute } from '@react-navigation/native';
import * as screens from '../../constants/screens';
import TextWrapper from '@components/TextWrapper';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

const GroupInviteSuccess = () => {
  const route = useRoute();
  const { inviteType = Labels.gameInvite.Friends, inviteMemberList = [] } =
    route?.params;
  const userProps = useUserTrackingProps();

  const renderNames = (name: string) => (
    <View style={styles.inviteName} key={name}>
      <CheckYello />
      <Text content={name} style={[globalStyles.subHeading, styles.name]} />
    </View>
  );

  const handleExploreApp = () => {
    replace(screens.BOTTOM_TAB);
    amplitudeTrackEvent(amplitudeEvents.EXPLORE_PICKLEBALL, userProps, {
      screenName: screens.GROUP_INVITE_SUCCESS,
    });
  };

  const handleNewGame = () => {
    navigate(screens.CREATE_NEW_GAME, { isEdit: false });
    amplitudeTrackEvent(amplitudeEvents.CREATE_GAME, userProps, {
      screenName: screens.GROUP_INVITE_SUCCESS,
    });
  };

  const handleNewGroup = () => {
    navigate(screens.CREATE_GROUP);
    amplitudeTrackEvent(amplitudeEvents.CREATE_GROUP, userProps, {
      screenName: screens.GROUP_INVITE_SUCCESS,
    });
  };

  return (
    <ImageBackground
      image={INVITE_SUCCESS}
      startShadow={Opacity.opacity1}
      shadow={Opacity.opacity10}>
      <View style={styles.container}>
      <View style={styles.modalView}>
        <Text
          content={'Labels.newGroup.InviteSent'}
          style={globalStyles.primaryText}
        />
        <Text
          content={'Labels.newGroup.InvitedLable'}
          style={styles.invitedLable}
        />
        <ScrollView style={styles.listContainer}>
          {inviteMemberList.map(renderNames)}
        </ScrollView>
      </View>

      <View style={styles.secondModalView}>
        <Text
          style={styles.inviteLinkText}
          content={'Labels.newGroup.createGroupSetup'}
        />

        <View style={styles.btnLogin}>
          <Button
            onPress={handleNewGroup}
            sideImageComponent={<PlusWhite />}
            width={Percentages.percent48}
            title={'Buttons.NEW_GROUP'}
            role={ButtonRole.transparentContainerActive}
            color={Color.white}
          />
          <TextWrapper style={styles.spacing16} />
          <Button
            onPress={handleNewGame}
            sideImageComponent={<PlusBlack />}
            width={Percentages.percent48}
            color={Color.chineseBlack}
            title={'Buttons.NEW_GAME'}
            role={ButtonRole.primary}
          />
          <TextWrapper style={styles.spacingBtns} />
        </View>
        <Button
          onPress={handleExploreApp}
          rightImageComponent={<ArrowRight />}
          role={ButtonRole.transparentContainerActive}
          color={Color.white}
          title={'Buttons.EXPLORE_APP'}
          style={styles.exploreButton}
        />
      </View>
      </View>
    </ImageBackground>
  );
};

export default GroupInviteSuccess;
