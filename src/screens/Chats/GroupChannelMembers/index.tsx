import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { useSendbirdChat, createGroupChannelMembersFragment } from '@sendbird/uikit-react-native';
import { useGroupChannel } from "@sendbird/uikit-chat-hooks";
import { goBack } from '@utils/navUtils';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import MoreIcon from '@assets/images/moreIcon';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PlusYellowHeader from '@assets/images/plusYellowHeader';
import styles from './styles';
import { SendbirdUser } from '@sendbird/uikit-utils';
import Text from '@components/Text';
import { ChatEnum, Color } from '@constants/common';
import { useBottomSheet } from '@sendbird/uikit-react-native-foundation';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const GroupChannelMembers = ({ route: { params } }: any) => {
    const { sdk } = useSendbirdChat();
    const { channel } = useGroupChannel(sdk, params.channelUrl);
    if (!channel) return null;
    const { openSheet } = useBottomSheet();

    const addNewMember = () => { }
    const navigateToBack = () => goBack();
    const navigateToGroupChannelInvite = () => { };

    const GroupChannelMembersFragment = createGroupChannelMembersFragment({
        Header: () => (
            <Header
                goBack={() => goBack()}
                title={Labels.chatFeed.members}
                titleStyle={styles.title}
                rightElement={<PlusYellowHeader />}
                disabledHeaderRight={false}
                onPressRightText={() => { }}
            />
        )
    });

    const onMorePress = (user: SendbirdUser) => {
        openSheet({
            sheetItems: [
                {
                    title: Labels.chatFeed.Ban,
                    titleColor: Color.red,
                    onPress: () => channel.banUser(user, 30, ChatEnum.ban),
                },
                { title: Labels.chatFeed.Mute, onPress: () => channel.muteUser(user) },
            ],
        })
    }

    const renderAllUser = (user: SendbirdUser) => {
        const profilePic = user?.plainProfileUrl === '' ? CHAT_USER_DEFAULT_PIC : { uri: user?.plainProfileUrl }
        return (
            <>
                <View style={styles.userItemContainer}>
                    <Image
                        source={profilePic}
                        style={styles.avatar}
                    />
                    <View style={styles.userInfoContainer}>
                        <Text
                            content={user?.nickname === '' ? Labels.chatFeed.NoNameWithBrackets : user?.nickname}
                            style={styles.username}
                        />
                    </View>
                    {user?.role === ChatEnum.operator && (
                        <Text
                            content={Labels.chatFeed.Admin}
                            style={styles.role}
                        />
                    )}
                    <TouchableOpacity onPress={(user) => onMorePress(user)}
                        style={styles.moreOptionsButton}>
                        <MoreIcon />
                    </TouchableOpacity>
                </View>
                <View style={styles.borderStyle} />
            </>
        )
    }

    return (
        <CommonSafeAreaView>
            <GroupChannelMembersFragment
                channel={channel}
                onPressHeaderLeft={navigateToBack}
                onPressHeaderRight={navigateToGroupChannelInvite}
                renderUser={(user) => renderAllUser(user)}
            />
        </CommonSafeAreaView>
    );
};

export default GroupChannelMembers;