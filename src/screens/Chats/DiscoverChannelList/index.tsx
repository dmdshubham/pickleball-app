import { GROUP_CHANNEL } from '@constants/screens';
import { createGroupChannelListFragment, useSendbirdChat } from '@sendbird/uikit-react-native';
import { navigate } from '@utils/navUtils';
import GroupList from './components/GroupList';
import { Labels } from '@constants/labels';

const GroupChannelListFragment = createGroupChannelListFragment({
    Header: () => null,
});

const DiscoverChannelList = () => {
    const { sdk } = useSendbirdChat();
    return (
        <>
            <GroupChannelListFragment
                onPressCreateChannel={() => {
                    // Navigate to GroupChannelCreate function.
                }}
                onPressChannel={channel => {
                    // Navigate to GroupChannel function.
                    navigate(GROUP_CHANNEL, { channelUrl: channel?.url });
                }}
                renderGroupChannelPreview={({ channel }) => {
                    const channelName = channel?.name || Labels.chatFeed.UnnamedGroup;
                    return (
                        <GroupList
                            channel={channel}
                            channelName={channelName}
                            pressOnChannel={() => navigate(GROUP_CHANNEL, { channelUrl: channel?.url })}
                        />
                    )
                }}
                channelListQueryParams={{
                    includeEmpty: true,
                    includeFrozen: false,
                }}
            />
        </>
    );
};

export default DiscoverChannelList;