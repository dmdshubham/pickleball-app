import { ArrowLeft, CHAT_USER_DEFAULT_PIC, RadioSelected, RadioUnseleted } from '@assets/images';
import Header from '@components/Header';
import Text from '@components/Text';
import { ButtonRole, Color, FontSizes, FontWeight } from '@constants/common';
import { useRoute } from '@react-navigation/native';
import globalStyles from '@styles/globalStyles';
import { goBack } from '@utils/navUtils';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Image, KeyboardAvoidingView, SafeAreaView, StatusBar, TextInput, TouchableOpacity, View } from 'react-native';
import InviteTopTab from './inviteTopTab';
import { styles } from './style';
import Button from '@components/Button';
import { isiOS } from '@constants/platform';
import { BehaviourType } from '@enums/ENUM';
import { formatNumber } from '@utils/commonUtils';
import { friendList } from '../../../data/DummyDataList';
import { Buttons } from '@constants/labels';


const InviteFriendsGroupContact = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const { initialTab, } = route.params;

  const [isSearchEnable, setIsSearchEnable] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [filteredList, setFilteredList] = useState();

  const handleSearch = (query: string) => {
    if (!query) {
      setFilteredList(); // Reset the list when search text is cleared
      return;
    }

    const filtered = friendList.filter(({ first_name, last_name }) => {
      const fullName = `${first_name} ${last_name}`.toLowerCase();
      return (
        first_name.toLowerCase().includes(query.toLowerCase()) ||
        last_name.toLowerCase().includes(query.toLowerCase()) ||
        fullName.includes(query.toLowerCase())
      );
    });

    setFilteredList(filtered);
  };

  const onChangeText = (text: string) => {
    const q = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    setSearchText(q);
    handleSearch(q?.trim());
  };

  const handleSelectItem = (item) => {
    setSelectedFriends((prevSelected) => {
      const isAlreadySelected = prevSelected.find(
        (selectedFriend) => selectedFriend.uuid === item.uuid
      );

      return isAlreadySelected
        ? prevSelected.filter((selectedFriend) => selectedFriend.uuid !== item.uuid)
        : [...prevSelected, item];
    });
  };

  const renderFriends = ({
    item,
  }) => {

    let profileUrl = item?.profile_image
      ? {
        url: item?.profile_image,
      }
      : CHAT_USER_DEFAULT_PIC;
    return (
      <TouchableOpacity onPress={()=>handleSelectItem(item)} style={styles.userItemContainer}>
        <Image source={profileUrl} style={styles.avatar} />
        <View style={styles.userInfoContainer}>
          <Text
            content={item?.first_name+ ' '+item?.last_name}
            style={styles.username}
          />
          {/* TODO US UT will be the city country from api */}
          <Text content={'US UT, '+ formatNumber(item.phone)} style={styles.cityDetail} />
        </View>
        {selectedFriends?.some(
          friend => friend?.uuid === item?.uuid,
        ) ? (
            <RadioSelected />
          ) : (
            <RadioUnseleted />
          )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeAreaContianer}>
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
        <StatusBar backgroundColor={Color.chineseBlack} />
        <View style={styles.container}>
          {isSearchEnable?  <View style={styles.searchContainer}>
            <TouchableOpacity onPress={()=>setIsSearchEnable(false)}>
              <ArrowLeft style={globalStyles.marginRight12} />
            </TouchableOpacity>
            <View  style={styles.inputContainer}>
              <TextInput
                onChangeText={onChangeText}
                value={searchText}
                placeholder={`${t('Labels.contacts.searchPlayers')}`}
                placeholderTextColor={Color.aquaMarine1}
                style={{fontSize:FontSizes.fontMedium3, color:Color.white, fontWeight:FontWeight.medium}}
                autoFocus={true}
              />
            </View>
          </View>:<Header
            goBack={() => goBack()}
            title={t('Labels.gameInvite.Invite') 
            }
            titleStyle={styles.headerTitle}
            disabledHeaderRight={false}
          />}
          {isSearchEnable ?  <View style={styles.friendsContainer}>
            <FlatList
              data={filteredList}
              extraData={filteredList}
              keyExtractor={(item, index) => index.toString()}
              scrollEnabled={true}
              renderItem={renderFriends}
              contentContainerStyle={{marginBottom:10}}
            />
            <Button
              onPress={()=>setIsSearchEnable(false)}
              style={styles.sendInviteButton}
              role={ButtonRole.secondary }
              title={Buttons.NEXT}
              titleStyle={styles.buttonTitle}
            />
          </View>:<InviteTopTab friendListInfo={selectedFriends} setIsSearchEnable={setIsSearchEnable} initialTab={initialTab} />}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default InviteFriendsGroupContact;
