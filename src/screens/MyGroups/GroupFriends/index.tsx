import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import Header from '@components/Header';
import { goBack, navigate, popToTop } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import SearchBar from '@components/NewSearchBar';
import { useIsFocused } from '@react-navigation/native';
import { createStyles } from '../styles';
import MyGroupHeader from '@components/MyGroupHeader';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import {
  Color,
  CountInt,
  Durations,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  ADD_GROUP_FRIENDS,
  ADD_NEW_GROUP,
  GROUP_CHANNEL,
} from '@constants/screens';
import Text from '@components/Text';
import { createStyles1 } from './styles';
import PlusBlackHeader from '@assets/images/plusBlackHeader';
import { Labels } from '@constants/labels';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { MyGroupFriendProps } from '@components/MyGroupCard/Types';
import MyGroupFriend from '@components/MyGroupFriend';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import MoreOptions from '@assets/images/moreOptions';
import ChatIcon from '@assets/images/chatIcon';
import GroupOptionModal from '../GroupOptionModal/GroupOptionModal';
import CommonAlertModal from '@components/CommonAlertModal';
import { ShowGlobalToast } from '@utils/toastProvider';
import NoDataComponent from '@components/NoDataComponent';
import { useTheme } from '@styles/theme/ThemeProvider';

const GroupsFriends = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const MyGroupsStyles = createStyles(theme);
  const ownStyle = createStyles1(theme);
  const [filteredFriends, setFilteredFriends] = useState<
    Array<MyGroupFriendProps>
  >([]);
  const [sheetVisible, setSheetVisible] = useState<boolean>(false);
  const [deleteVisible, setDeleteVisible] = useState<boolean>(false);
  const {
    groupObj,
    fetchGroupDetailsApi,
    deleteGroupApi,
    loading,
    loadingFriends,
  } = useCreateNewGroup();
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

  const onPressEdit = () => {
    setSheetVisible(false);
    setTimeout(() => {
      navigate(ADD_NEW_GROUP);
    }, Durations.Low);
  };

  const onPressDelete = () => {
    setSheetVisible(false);
    setTimeout(() => {
      setDeleteVisible(true);
    }, Durations.Low);
  };

  const deleteUser = () => {
    setDeleteVisible(false);
    deleteGroupApi(() => {
      ShowGlobalToast(
        Labels.newGroup.groupDeleted,
        ToastEnumType.success,
        Durations.High,
        ToastEnumType.modal,
      );
      setTimeout(() => popToTop(), Timeout.timeout200);
    });
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: MyGroupFriendProps;
    index: number;
  }) => <MyGroupFriend item={item} key={index} isGroup={true} />;

  return (
    <View style={MyGroupsStyles.container}>
      <CommonSafeAreaView style={MyGroupsStyles.container}>
        <Header
          goBack={goBack}
          title={t('Buttons.BACK')}
          titleStyle={MyGroupsStyles.headerTitle}
          containerStyle={MyGroupsStyles.headerContainer}
          rightElement={
            <View style={MyGroupsStyles.topRightHeader}>
              <TouchableOpacity
                onPress={() =>
                  navigate(GROUP_CHANNEL, {
                    channelUrl: groupObj?.channel_url,
                  })
                }
                style={MyGroupsStyles.chatOption}>
                <ChatIcon color={theme.colors.primary} />
              </TouchableOpacity>
              {userData?.uuid === groupObj?.created_by_uuid ? (
                <TouchableOpacity
                  onPress={() => setSheetVisible(true)}
                  style={MyGroupsStyles.moreOptions}>
                  <MoreOptions color={theme.colors.primary} />
                </TouchableOpacity>
              ) : null}
            </View>
          }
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
              <PlusBlackHeader stroke={theme?.dark ? null : Color.white} />
            </TouchableOpacity>
          ) : null}
        </View>

        {(groupObj?.members?.length ?? CountInt.count0) > CountInt.count0 ? (
          <View style={ownStyle.searchContainer}>
            <SearchBar
              searchText={searchText}
              handleSearch={val => handleSearch(val)}
              placeHolder={t('Labels.homeFeed.SearchFriends')}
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
          ListEmptyComponent={() =>
            loading || loadingFriends ? null : (
              <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />
            )
          }
          keyExtractor={item => `${item.uuid}`}
        />
        {loading || loadingFriends ? (
          <View style={StyleSheet.absoluteFill}>
            <ActivityIndicatorComponent visible withModal={false} />
          </View>
        ) : null}
        <GroupOptionModal
          isSheetVisible={sheetVisible}
          setSheetVisible={setSheetVisible}
          onPressEdit={onPressEdit}
          onPressDelete={onPressDelete}
        />
        <CommonAlertModal
          isSheetVisible={deleteVisible}
          setSheetVisible={setDeleteVisible}
          content={'Labels.newGroup.groupDelete'}
          filledButtonTitle={'Buttons.DELETE'}
          onPressFilledButton={deleteUser}
          onPressTransparentButton={() => setDeleteVisible(false)}
          showBlurBackground
        />
      </CommonSafeAreaView>
    </View>
  );
};

export default GroupsFriends;
