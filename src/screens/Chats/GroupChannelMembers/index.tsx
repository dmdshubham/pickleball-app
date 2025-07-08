import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { useGroupChannel } from '@sendbird/uikit-chat-hooks';
import { goBack } from '@utils/navUtils';
import Header from '@components/Header';
import { Labels } from '@constants/labels';
import { createStyles } from './styles';
import Text from '@components/Text';
import { CountInt } from '@constants/common';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTranslation } from 'react-i18next';
import SearchBar from '@components/NewSearchBar';
import _ from 'lodash';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { MyGroupFriendProps } from '@components/MyGroupCard/Types';
import NoDataComponent from '@components/NoDataComponent';
import MyGroupFriend from '@components/MyGroupFriend';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useTheme } from '@styles/theme/ThemeProvider';

const GroupChannelMembers = ({ route: { params } }: any) => {
  const { sdk } = useSendbirdChat();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { channel } = useGroupChannel(sdk, params.channelUrl);
  const { t } = useTranslation();
  const [searchText, setSearchText] = useState<string>('');
  const [filteredFriends, setFilteredFriends] = useState<
    Array<MyGroupFriendProps>
  >([]);
  const { groupObj, fetchGroupDetailsApi, loading, loadingFriends } =
    useCreateNewGroup();

  useEffect(() => {
    if (channel?.data) {
      const channelData = channel?.data ? JSON.parse(channel.data) : {};
      fetchGroupDetailsApi(channelData?.group_id);
    }
  }, [channel]);

  useEffect(() => {
    if (groupObj) {
      setFilteredFriends(groupObj?.members ?? []);
    }
  }, [groupObj]);

  const navigateToBack = () => goBack();

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text?.trim() === '') {
      setFilteredFriends(groupObj?.members ?? []);
    } else {
      const newFiltered = (groupObj?.members ?? []).filter(member =>
        `${member.first_name} ${member.last_name}`
          ?.toLowerCase()
          .includes(text.toLowerCase()),
      );
      setFilteredFriends(newFiltered);
    }
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: MyGroupFriendProps;
    index: number;
  }) => (
    <MyGroupFriend
      item={item}
      key={index}
      isGroup={false}
      noRightButton={true}
    />
  );

  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent visible={loading} />
      <Header
        goBack={navigateToBack}
        title={'Buttons.BACK'}
        titleStyle={styles.title}
        disabledHeaderRight={true}
      />
      {!loading ? (
        <>
          <View style={styles.userItem}>
            <Text
              style={styles.name}
              content={
                Labels.exploreScreen.Friends +
                ` (${groupObj?.members?.length ?? CountInt.count0})`
              }
              numberOfLines={CountInt.count2}
              ellipsizeMode="tail"
            />
          </View>

          {(groupObj?.members?.length ?? CountInt.count0) > CountInt.count0 ? (
            <View style={styles.searchContainer}>
              <SearchBar
                searchText={searchText}
                handleSearch={val => handleSearch(val)}
                placeHolder={t('Labels.homeFeed.SearchFriends')}
                isNumberAccept={true}
                style={styles.searchBox}
                titleStyle={styles.searchTitle}
                isLeftIcon
              />
            </View>
          ) : null}

          <FlatList
            style={styles.subView}
            data={filteredFriends}
            renderItem={renderItem}
            ListEmptyComponent={() =>
              loading || loadingFriends ? null : (
                <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />
              )
            }
            keyExtractor={item => `${item.uuid}`}
          />
        </>
      ) : null}
    </CommonSafeAreaView>
  );
};

export default GroupChannelMembers;
