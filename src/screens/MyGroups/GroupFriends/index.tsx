import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import SearchBar from '@components/NewSearchBar';
import { useIsFocused } from '@react-navigation/native';
import { MyGroupsStyles } from '../styles';
import MyGroupHeader from '@components/MyGroupHeader';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { CountInt } from '@constants/common';
import { ADD_GROUP_FRIENDS } from '@constants/screens';
import Text from '@components/Text';
import { ownStyle } from './styles';
import PlusBlackHeader from '@assets/images/plusBlackHeader';
import { Labels } from '@constants/labels';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { MyGroupFriendProps } from '@components/MyGroupCard/Types';
import MyGroupFriend from '@components/MyGroupFriend';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';

const GroupsFriends = () => {
  const { t } = useTranslation();
  const [filteredFriends, setFilteredFriends] = useState<
    Array<MyGroupFriendProps>
  >([]);
  const { groupObj, fetchGroupDetailsApi, loading, loadingFriends } =
    useCreateNewGroup();
  const [searchText, setSearchText] = useState('');
  const isFocused = useIsFocused();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  useEffect(() => {
    if (isFocused) {
      fetchGroupDetailsApi();
    }
  }, [isFocused]);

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

  useEffect(() => {
    if (groupObj) {
      setFilteredFriends(groupObj?.members ?? []);
    }
  }, [groupObj]);

  const renderItem = ({
    item,
    index,
  }: {
    item: MyGroupFriendProps;
    index: number;
  }) => <MyGroupFriend {...item} key={index} isGroup={true} />;

  return (
    <View style={MyGroupsStyles.container}>
      <CommonSafeAreaView style={MyGroupsStyles.container}>
        <Header
          goBack={goBack}
          title={t('Buttons.BACK')}
          titleStyle={MyGroupsStyles.headerTitle}
          containerStyle={MyGroupsStyles.headerContainer}
        />
        <MyGroupHeader {...groupObj} />
        <View style={ownStyle.userItem}>
          <View style={ownStyle.borderLine}>
            <Text
              style={ownStyle.name}
              content={
                Labels.exploreScreen.Friends +
                `(${groupObj?.members?.length ?? CountInt.count0})`
              }
              numberOfLines={CountInt.count2}
              ellipsizeMode="tail"
            />
          </View>
          {userData?.uuid === groupObj?.created_by_uuid ? (
            <TouchableOpacity
              style={MyGroupsStyles.headerRightView}
              onPress={() => navigate(ADD_GROUP_FRIENDS)}>
              <PlusBlackHeader />
            </TouchableOpacity>
          ) : null}
        </View>

        {(groupObj?.members?.length ?? CountInt.count0) > CountInt.count0 ? (
          <View style={ownStyle.searchContainer}>
            <SearchBar
              searchText={searchText}
              handleSearch={val => handleSearch(val)}
              placeHolder={t('Labels.homeFeed.SearchFriends')}
              autoFocus={true}
              isNumberAccept={true}
              style={MyGroupsStyles.searchBox}
              titleStyle={MyGroupsStyles.searchTitle}
              isLeftIcon
            />
          </View>
        ) : null}
        <FlatList
          style={ownStyle.subView}
          data={filteredFriends}
          renderItem={renderItem}
          keyExtractor={item => `${item.uuid}`}
        />
        {loading || loadingFriends ? (
          <View style={StyleSheet.absoluteFill}>
            <ActivityIndicatorComponent visible withModal={false} />
          </View>
        ) : null}
      </CommonSafeAreaView>
    </View>
  );
};

export default GroupsFriends;
