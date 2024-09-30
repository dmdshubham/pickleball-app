import { GROUP_CHANNEL } from '@constants/screens';
import { createGroupChannelCreateFragment } from '@sendbird/uikit-react-native';
import { goBack, replace } from '@utils/navUtils';

const GroupChannelCreateFragment = createGroupChannelCreateFragment();

//TODO: Need to customise this screen

const GroupChannelCreate = () => {
  return (
    <GroupChannelCreateFragment
      onCreateChannel={async channel => {
        // Navigate to GroupChannel function.
        replace(GROUP_CHANNEL, { channelUrl: channel.url });
      }}
      onPressHeaderLeft={() => {
        goBack();
      }}
    />
  );
};

export default GroupChannelCreate;
