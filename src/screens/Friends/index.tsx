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
import { Color } from '@constants/common';
import { dummyData } from '../../data/DummyDataList';
import { PENDING_INVITE, REQUEST_LIST } from '@constants/screens';
import globalStyles from '@styles/globalStyles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { getFriendList } from './reducers/friendsListSlice';

const Friends = () => {
  const [currentSearchText, setCurrentSearchText] = useState('');

  const friendsRequests = 12;
  const pendingInvites = 4;

  const data =   useSelector(
    (state: RootState) => state.reducer.friendsListSlice,
  );
  
const dispatch = useDispatch()

 useEffect(() => {
    dispatch(getFriendList())
 }, [])

  const renderItem = ({ item }) => (
    <View style={styles.userItem}>
      {item.image ? 
      <Image source={item.image} style={styles.avatar} /> : 
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg  />
        </View> 
      }
      <View style={styles.borderLine}>
      <View>
        <Text style={styles.name} content={item.name} />
        <Text
          style={styles.details}
          content={`${item.address} • ${item.date}`}
        />
      </View>
      <TouchableOpacity style={styles.moreOptions}>
        <ThreeDots />
      </TouchableOpacity>
    </View>
    </View>
  );

  return (
    <CommonSafeAreaView style={styles.container}>
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
        disabledHeaderRight={false}
      />
      <View style={styles.subContainer}>
        <SearchBar
          searchText={currentSearchText}
          handleSearch={val => setCurrentSearchText(val)}
          placeHolder={`${t('Labels.myAccount.searchByUser')}`}
          autoFocus={false}
          isNumberAccept={true}
        />

        <TouchableOpacity onPress={() => navigate(REQUEST_LIST)} style={styles.notificationItem}>
          <Text
            style={styles.notificationText}
            content={`${t('Labels.myAccount.youHave')} ${friendsRequests} ${t('Labels.myAccount.friendRequests')}`}
          />
          <RightArrow color={Color.white}/>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigate(PENDING_INVITE)} style={styles.notificationItem}>
          <Text
            style={styles.notificationText}
            content={`${t('Labels.myAccount.youHave')} ${pendingInvites} ${t('Labels.myAccount.pendingInvites')}`}

          />
        <RightArrow color={Color.white}/>

        </TouchableOpacity>
      </View>

        <FlatList
        style={styles.listView}
          data={dummyData}
          renderItem={renderItem}
          keyExtractor={item => item.name}
        />
    </CommonSafeAreaView>
  );
};
export default Friends;
