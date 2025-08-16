import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import GroupListItem from './GroupListItem';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import NoDataComponent from '@components/NoDataComponent';
import useGetMyGroups from '@redux/hooks/useGetMyGroups';
import PlusBlackHeader from '@assets/images/plusBlackHeader';
import SearchBar from '@components/NewSearchBar';
import { Color, PAYWALL_OFFERINGS } from '@constants/common';
import { usePaywall } from '@hooks/usePaywall';
import { ADD_NEW_GROUP } from '@constants/screens';
import { useIsFocused } from '@react-navigation/native';
import { MyGroupItemProps } from '@components/MyGroupCard/Types';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const MyGroups = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const MyGroupsStyles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const {
    myGroupsList,
    filteredList,
    setFilteredGroups,
    loading,
    setMyGroups,
    getMyGroupsList,
  } = useGetMyGroups();
  const [searchText, setSearchText] = useState('');
  const { triggerPaywall, isSubscribed } = usePaywall();
  const isFocused = useIsFocused();
  const { clearGroupInfo } = useCreateNewGroup();

  useEffect(() => {
    clearGroupInfo();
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
      const newFiltered = myGroupsList?.filter((group: MyGroupItemProps) =>
        group?.group_name?.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredGroups(newFiltered);
    }
  };

  const handlePlusButton = async () => {
    if (isSubscribed) {
      navigate(ADD_NEW_GROUP);
    } else if (myGroupsList?.length > 1) {
      const didSubscribe = await triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.MORE_PRIVATE_GROUPS,
        onAlreadySubscribed: () => {
          navigate(ADD_NEW_GROUP);
        },
      });
      if (didSubscribe) {
        navigate(ADD_NEW_GROUP);
      }
    } else {
      navigate(ADD_NEW_GROUP);
    }
  };

  return (
    <View style={MyGroupsStyles.container}>
      <CommonSafeAreaView>
        <Header
          goBack={() => goBack()}
          title={t('Buttons.BACK')}
          titleStyle={MyGroupsStyles.headerTitle}
          containerStyle={MyGroupsStyles.headerContainer}
          rightElement={
              <View style={MyGroupsStyles.headerRightView}>
                <PlusBlackHeader stroke={theme.colors.background} />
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
          />
        </View>
        <FlatList
          style={MyGroupsStyles.innerView}
          data={filteredList}
          renderItem={({ item, index }) => (
            <GroupListItem item={item} index={index} theme={theme} />
          )}
          ListEmptyComponent={
            loading ? (
              <View
                style={[
                  MyGroupsStyles.container,
                  MyGroupsStyles.loaderContainer,
                ]}>
                <ActivityIndicatorComponent
                  visible
                  withModal={false}
                  style={MyGroupsStyles.loaderStyle}
                />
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

export default MyGroups;