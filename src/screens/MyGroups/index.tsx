import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { MyGroupsStyles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import GroupListItem from './GroupListItem';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import NoDataComponent from '@components/NoDataComponent';
import useGetMyGroups from '@redux/hooks/useGetMyGroups';
import PlusBlackHeader from '@assets/images/plusBlackHeader';
import SearchBar from '@components/NewSearchBar';

const MyGroups = () => {
  const { t } = useTranslation();
  const { myGroupsList, loading, setMyGroups, getMyGroupsList } =
    useGetMyGroups();
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    getMyGroupsList();
    return () => {
      setMyGroups([]);
    };
  }, []);

  const handlePlusButton = () => {};

  return (
    <View style={MyGroupsStyles.container}>
      <CommonSafeAreaView style={MyGroupsStyles.container}>
        <Header
          goBack={() => goBack()}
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
            handleSearch={val => setSearchText(val)}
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
          data={myGroupsList}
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
          scrollEnabled={false}
        />
      </CommonSafeAreaView>
    </View>
  );
};

export default MyGroups;
