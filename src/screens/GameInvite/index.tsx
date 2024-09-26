import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  Percentages,
  Color,
  FontSizes,
  Fonts,
} from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import Text from '@components/Text';
import { goBack, navigate } from '@utils/navUtils';
import TabHeader from '@components/TabHeader';
import FriendsGameInvite from './FriendsGameInvite';
import GroupGameInvite from './GroupGameInvite';
import * as screens from '../../constants/screens';
import { InvitedMembers } from '../../data/DummyDataList';

const GameInvite = ({ }) => {
  const [tabName, setTab] = useState(Labels.gameInvite.Friends);

  const tabItemPress = (itemName: any) => {
    setTab(itemName);
  };

  const renderTabContent = () => {
    switch (tabName) {
      case Labels.gameInvite.Friends:
        return <FriendsGameInvite />;
      case Labels.gameInvite.Groups:
        return <GroupGameInvite />;
      default:
        break;
    }
  };

  const onCancelPress = () => {
    goBack()
  }

  const inviteFriendsOrGroup = () => {
    // game invite API hit
    navigate(screens.GAME_INVITE_SUCCESS, {
      inviteType: tabName,
      inviteMemberList: InvitedMembers
    })
  }

  const renderButtons = () => (
    <View style={styles.buttonContainer}>
      <Button
        width={Percentages.percent45}
        title={Buttons.CANCEL}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={(onCancelPress)}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={Buttons.INVITE}
        role={ButtonRole.primary}
        onPress={inviteFriendsOrGroup}
      />
    </View>
  )

  return (
    <SafeAreaView style={styles.safeView}>
    <View style={styles.container} >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text
          content={Labels.gameInvite.Invite}
          fontSize={FontSizes.fontLarge6}
          fontFamily={Fonts.workSansMedium}
          style={styles.inviteHeader}
        />
        <View style={styles.tabContainer}>
          <TabHeader
            heading={Labels.gameInvite.Friends}
            selectedTitle={tabName} tabSelectedItem={tabItemPress}
            tabHeaders={[Labels.gameInvite.Friends, Labels.gameInvite.Groups]} 
          />
        </View>
        {renderTabContent()}
        <View style={styles.footerView} />
      </ScrollView>
    {renderButtons()}
    </View>
    </SafeAreaView>
  );
};

export default GameInvite;
