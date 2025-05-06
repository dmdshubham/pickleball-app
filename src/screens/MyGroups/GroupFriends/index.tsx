import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import NoDataComponent from '@components/NoDataComponent';
import useGetMyGroups from '@redux/hooks/useGetMyGroups';
import PlusBlackHeader from '@assets/images/plusBlackHeader';
import SearchBar from '@components/NewSearchBar';
import { ADD_GROUP_FRIENDS } from '@constants/screens';
import { useIsFocused } from '@react-navigation/native';
import { MyGroupsStyles } from '../styles';
import GroupListItem from '../GroupListItem';

const GroupsFriends = () => {
  const { t } = useTranslation();
  const {
    myGroupsList,
    filteredList,
    setFilteredGroups,
    loading,
    setMyGroups,
    getMyGroupsList,
  } = useGetMyGroups();
  const [searchText, setSearchText] = useState('');
  const isFocused = useIsFocused();

  useEffect(() => {
    getMyGroupsList();
    return () => {
      setMyGroups([]);
    };
  }, [isFocused]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text?.trim() === '') {
      setFilteredGroups(myGroupsList);
    } else {
      const newFiltered = myGroupsList.filter(group =>
        group?.group_name.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredGroups(newFiltered);
    }
  };

  const handlePlusButton = () => {
    navigate(ADD_GROUP_FRIENDS);
  };

  return (
    <View style={MyGroupsStyles.container}>
      <CommonSafeAreaView style={MyGroupsStyles.container}>
        <Header
          goBack={goBack}
          title={t('Buttons.BACK')}
          titleStyle={MyGroupsStyles.headerTitle}
          containerStyle={MyGroupsStyles.headerContainer}
          rightElement={
            <View style={MyGroupsStyles.headerRightView}>
              <PlusBlackHeader />
            </View>
          }
          onPressRightText={handlePlusButton}
        />
        <View style={MyGroupsStyles.searchContainer}>
          <SearchBar
            searchText={searchText}
            handleSearch={val => handleSearch(val)}
            placeHolder={`${t('Labels.contacts.SearchByGroup')}`}
            autoFocus={true}
            isNumberAccept={true}
            style={MyGroupsStyles.searchBox}
            titleStyle={MyGroupsStyles.searchTitle}
            isLeftIcon
          />
        </View>
        <FlatList
          style={MyGroupsStyles.innerView}
          data={filteredList}
          renderItem={GroupListItem}
          ListEmptyComponent={
            loading ? (
              <View
                style={[
                  MyGroupsStyles.container,
                  MyGroupsStyles.loaderContainer,
                ]}>
                <ActivityIndicatorComponent visible withModal={false} />
              </View>
            ) : (
              <NoDataComponent noDataText={'Labels.homeFeed.NoGroups'} />
            )
          }
          contentContainerStyle={MyGroupsStyles.flatListContentContainer}
        />
      </CommonSafeAreaView>
    </View>
  );
};

export default GroupsFriends;
