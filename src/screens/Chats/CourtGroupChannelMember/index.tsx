import React, { useState } from 'react';
import { View, Image, FlatList } from 'react-native';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { goBack } from '@utils/navUtils';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { createStyles } from './styles';
import { SendbirdUser } from '@sendbird/uikit-utils';
import Text from '@components/Text';
import { ChatEnum, CountInt } from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';
import SearchBar from '@components/NewSearchBar';
import NoDataComponent from '@components/NoDataComponent';

const CourtGroupChannelMember = ({ route: { params } }: any) => {
    const { sdk, currentUser } = useSendbirdChat();
    const { channel } = useGroupChannel(sdk, params.channelUrl);
    const { t } = useTranslation();
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const [searchText, setSearchText] = useState<string>('');

    const navigateToBack = () => goBack();

    const members = channel?.members ?? [];
    const filteredMembers = members.filter(
        (user) =>
            user.userId !== currentUser?.userId &&
            user.nickname?.toLowerCase().includes(searchText.toLowerCase())
    );

    const renderAllUser = (user: SendbirdUser) => {
        const profilePic =
            user?.plainProfileUrl === ''
                ? CHAT_USER_DEFAULT_PIC
                : { uri: user?.plainProfileUrl };
        return (
            <>
                <View style={styles.userItemContainer}>
                    <Image source={profilePic} style={styles.avatar} />
                    <View style={styles.userInfoContainer}>
                        <Text
                            content={
                                user?.nickname === '' || user?.nickname === ' '
                                    ? t('Labels.chatFeed.NoNameWithBrackets')
                                    : user?.nickname
                            }
                            style={styles.username}
                        />
                    </View>
                    {user?.role === ChatEnum.operator && (
                        <Text content={t('Labels.chatFeed.Admin')} style={styles.role} />
                    )}
                </View>
                <View style={styles.borderStyle} />
            </>
        );
    };

    return (
        <CommonSafeAreaView>
            <Header
                goBack={navigateToBack}
                title={'Buttons.BACK'}
                titleStyle={styles.title}
                disabledHeaderRight={true}
            />
            <View style={styles.userItem}>
                <Text
                    style={styles.name}
                    content={
                        Labels.exploreScreen.Friends +
                        ` (${(channel?.members.length - CountInt.count1) ?? CountInt.count0})`
                    }
                    numberOfLines={CountInt.count2}
                    ellipsizeMode="tail"
                />
            </View>

            {((channel?.members.length - CountInt.count1) ?? CountInt.count0) > CountInt.count0 ? (
                <View style={styles.searchContainer}>
                    <SearchBar
                        searchText={searchText}
                        handleSearch={val => setSearchText(val)}
                        placeHolder={t('Labels.homeFeed.SearchFriends')}
                        isNumberAccept={true}
                        style={styles.searchBox}
                        titleStyle={styles.searchTitle}
                    />
                </View>
            ) : null}
            <FlatList
                data={filteredMembers}
                keyExtractor={(item) => item.userId}
                renderItem={({ item }) => renderAllUser(item)}
                ListEmptyComponent={() =>
                (
                    <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />
                )
                }
            />
        </CommonSafeAreaView>
    );
};

export default CourtGroupChannelMember;
