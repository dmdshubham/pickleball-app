import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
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
import { goBack } from '@utils/navUtils';
import TabHeader from '@components/TabHeader';
import FriendsGameInvite from './FriendsGameInvite';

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
        return <FriendsGameInvite />;
      default:
        break;
    }
  };

  const onBackPress = () => {
    goBack()
  }

  const inviteFriends = () => {
  }

  const renderFooter = () => (
    <View style={styles.buttonContainer}>
      <Button
        width={Percentages.percent45}
        title={Buttons.BACK}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={(onBackPress)}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={Buttons.INVITE}
        role={ButtonRole.primary}
        onPress={inviteFriends}
      />
    </View>
  )

  return (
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
      </ScrollView>
    {renderFooter()}
    </View>
  );
};

export default GameInvite;
