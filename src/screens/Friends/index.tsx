import { FlatList, Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import {  DefaultUserImg, RightArrow, ThreeDots } from '@assets/images';
import Header from '@components/Header';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { goBack, navigate } from '@utils/navUtils';
import { t } from 'i18next';
import SearchBar from '@components/NewSearchBar';
import { useEffect, useState } from 'react';
import { Color, CountInt } from '@constants/common';
import { PENDING_INVITE, REQUEST_LIST } from '@constants/screens';
import globalStyles from '@styles/globalStyles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { getFriendList } from './reducers/friendsListSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import ProfileOptionModal from '@screens/UserProfile/component/ProfileOptionModal';
import { clearremoveFriendState, removeFriend } from './reducers/removeFirendSlice';
import NoDataComponent from '@components/NoDataComponent';
import { useIsFocused } from '@react-navigation/native';
import useBlockUser from '@screens/UserProfile/hooks/useBlockUser';
import { getLocationAndTime } from '@utils/commonUtils';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import useUnblockUser from '@screens/UserProfile/hooks/useUnblockUser';
import { getFriendsCount } from './reducers/getFriendsCountSlice';
import ShareLinkModal from '@screens/UserProfile/component/ShareLinkModal';
import { UserProfileLink } from '../../data/DummyDataList';
import { Labels } from '@constants/labels';

const Friends = () => {
  const [currentSearchText, setCurrentSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
    const [alertFor, setAlertFor] = useState('');
    const [alertModal, setAlertModal] = useState(false);
    const [blockUserId, setBlockUserId] = useState<string | null>(null);
    const [isBlocked, setIsBlocked] = useState<boolean | null>(null);
    
  const [shareModal, setShareModal] = useState<boolean>(false);

  const {friendsData, loading} =   useSelector(
    (state: RootState) => state.reducer.friendsListSlice,
  );
  const {state, loading: removeFriendLoading} =   useSelector(
    (state: RootState) => state.reducer.removeFriendSlice,
  );


  const {friendsCountData} =   useSelector(
    (state: RootState) => state.reducer.getFriendsCountSlice,
  );
  const isFocused = useIsFocused();
  
  const dispatch = useDispatch()
  const { handleBlockUser } = useBlockUser();
  const {handleUnblockUser} = useUnblockUser()
 useEffect(() => {
    if (isFocused || state?.success) {
      dispatch(getFriendList())
      dispatch(getFriendsCount())
    }
return () => dispatch(clearremoveFriendState())

 }, [isFocused, state?.success])
 
 useEffect(() => {
    if (friendsData) {
      setFilteredData(friendsData?.data);
    }
  }, [friendsData]);

 useEffect(() => {
    if (currentSearchText.trim() === '') {
      setFilteredData(friendsData?.data);
    } else {
      const filtered = friendsData?.data?.filter(item =>
        item?.first_name.toLowerCase().includes(currentSearchText.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  }, [currentSearchText]);
const onPressUnFriend = () => {
    
     setSheetVisible(false)
     setTimeout(() =>{
        dispatch(clearremoveFriendState())
         dispatch(removeFriend(selectedItem?.uuid))
     },500)
}

const onPressShare = async () => {
  setShareModal(true);
};

  const onPressBlock = (isBlocked?: boolean) => {
    setAlertFor(isBlocked ? t('Labels.contacts.unBlock') :  t('Labels.contacts.block'));
    setAlertModal(true);

  };
  const handleBlock = (item: ItemProps, isBlocked?: boolean) => {
    if (item?.uuid) {
      onPressBlock(isBlocked);
      setIsBlocked(isBlocked);
      setBlockUserId(item?.uuid);
    } 
  };

  const blockUser = () => {
    
    blockUserId ? isBlocked ? handleUnblockUser(selectedItem?.uuid) : handleBlockUser(blockUserId) : null;
    setAlertModal(false);
  };
  const renderItem = ({ item }) => (
    <View style={styles.userItem}>
      {item.profile_image ? 
      <Image source={{uri: item.profile_image}} style={styles.avatar} /> : 
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg  />
        </View> 
      }
      <View style={styles.borderLine}>
      <View>
        <Text style={styles.name} content={`${item.first_name} ${item.last_name}`} />
        <Text
          style={styles.details}
          content={getLocationAndTime(item?.city, item?.state, item?.time_ago_hours)}
        />
      </View>
      <TouchableOpacity onPress={() => {setSheetVisible(true);
        setSelectedItem(item);
        
      }} style={styles.moreOptions}>
        <ThreeDots />
      </TouchableOpacity>
    </View>
    </View>
  );

  return (
    <CommonSafeAreaView style={styles.container}>
        <ActivityIndicatorComponent visible={loading || removeFriendLoading}/>
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
        disabledHeaderRight={false}
      />
      <View style={styles.subContainer}>
       {friendsData?.length > CountInt.count0 ? <SearchBar
          searchText={currentSearchText}
          handleSearch={val => setCurrentSearchText(val)}
          placeHolder={`${t('Labels.myAccount.searchByUser')}`}
          autoFocus={false}
          isNumberAccept={true}
        /> : null}

       {friendsCountData?.friend_request_count ? <TouchableOpacity onPress={() => navigate(REQUEST_LIST)} style={styles.notificationItem}>
          <Text
            style={styles.notificationText}
            content={`${t('Labels.myAccount.youHave')} ${friendsCountData?.friend_request_count} ${t('Labels.myAccount.friendRequests')}`}
          />
          <RightArrow color={Color.white}/>
        </TouchableOpacity> : null}
       {friendsCountData?.pending_invites_count ? <TouchableOpacity onPress={() => navigate(PENDING_INVITE)} style={styles.notificationItem}>
          <Text
            style={styles.notificationText}
            content={`${t('Labels.myAccount.youHave')} ${friendsCountData?.pending_invites_count} ${t('Labels.myAccount.pendingInvites')}`}

          />
        <RightArrow color={Color.white}/>

        </TouchableOpacity> : null}
      </View>

        <FlatList
        style={styles.listView}
          data={filteredData}
          renderItem={renderItem}
          keyExtractor={item => item.name}
          ListEmptyComponent={() => (
            <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />
          )}
        />
        <ProfileOptionModal
        isSheetVisible={sheetVisible}
        blockUserId={blockUserId}
        setSheetVisible={setSheetVisible}
        selectedItem={selectedItem}
        onPressShare={() =>onPressShare() }
        onPressUnFriend={() => onPressUnFriend()}
        onPressBlock={(isBlocked) => handleBlock(selectedItem, isBlocked) }
        onPressManageNotifications={() => {}}
      />
              <AlertModal
          isSheetVisible={alertModal}
          setSheetVisible={setAlertModal}
          alertFor={alertFor}
          blockUser={blockUser}
        />


      <ShareLinkModal
        isSheetVisible={shareModal}
        setSheetVisible={setShareModal}
        link={`${UserProfileLink}${selectedItem?.uuid}`}
        title={Labels.contacts.shareYourProfile}
      />

    </CommonSafeAreaView>
  );
};
export default Friends;
