import { useNavigation, useRoute } from "@react-navigation/native";
import { createGroupChannelSettingsFragment, useSendbirdChat } from "@sendbird/uikit-react-native";
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { GROUP_CHANNEL_MEMBERS } from "@constants/screens";
import { SafeAreaView } from "react-native";
import GroupInfoComponent from "./components/GroupInfoComponent";
import GroupSettingsMenu from "./components/GroupSettingsMenu";
import Header from "@components/Header";
import { Buttons, Labels } from "@constants/labels";
import styles from "./styles";

const GroupChannelSettings = () => {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();

  const { sdk } = useSendbirdChat();
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  if (!channel) { return null; }

  const onChangeToggle = () => { }

  const GroupChannelSettingsFragment2 = createGroupChannelSettingsFragment({
    Header: () => (
      <Header
        goBack={() => navigation.goBack()}
        title={Labels.chatFeed.groupInformation}
        titleStyle={styles.title}
        rightTextStyle={styles.editText}
        rightText={Buttons.EDIT}
      />
    ),
    Info: () => (
      <GroupInfoComponent
        channel={channel}
      />
    ),
    Menu: () => (
      <GroupSettingsMenu
        onChangeToggle={onChangeToggle}
        onPressMember={() => navigation.push(GROUP_CHANNEL_MEMBERS, { channelUrl: params.channelUrl })}
      />
    ),
  });


  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <GroupChannelSettingsFragment2
        channel={channel}
        onPressHeaderLeft={() => navigation.goBack()}
      // onPressMenuLeaveChannel={navigateToGroupChannelListScreen}
      // onPressMenuMembers={navigateToGroupChannelMembersScreen}
      // onPressMenuModeration={navigateToGroupChannelModerationScreen}
      // onPressMenuNotification={navigateToGroupChannelNotificationScreen}
      // onPressMenuSearchInChannel={navigateToMessageSearchScreen}
      />
    </SafeAreaView>
  );
};

export default GroupChannelSettings