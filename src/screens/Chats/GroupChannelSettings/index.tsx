import { useNavigation, useRoute } from "@react-navigation/native";
import { createGroupChannelSettingsFragment, useSendbirdChat } from "@sendbird/uikit-react-native";
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { GROUP_CHANNEL_LIST, GROUP_CHANNEL_MEMBERS } from "@constants/screens";

//TODO: Need to customise this screen
const GroupChannelSettings = () => {
    const navigation = useNavigation<any>();
    const { params } = useRoute<any>();
    
    const { sdk } = useSendbirdChat();
    const { channel } = useGroupChannel(sdk, params.channelUrl);
    if (!channel) {return null;}

    const GroupChannelSettingsFragment = createGroupChannelSettingsFragment();
  
    return (
      <GroupChannelSettingsFragment
        channel={channel}
        onPressHeaderLeft={() => {
          navigation.goBack();
        }}
        onPressMenuModeration={() => {
          // Navigate to group channel moderation
          navigation.push(GROUP_CHANNEL_LIST);
        }} 
        onPressMenuMembers={function (): void {
          navigation.push(GROUP_CHANNEL_MEMBERS, {channelUrl: params.channelUrl})
        }} 
        onPressMenuLeaveChannel={function (): void {
          throw new Error('Function not implemented.');
        }}    
      />
    );
  };

  export default GroupChannelSettings
  