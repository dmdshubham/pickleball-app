import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  TouchableWithoutFeedback,
  View,
  FlatList,
} from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Length,
  Percentages,
} from '@constants/common';
import { rf } from '@utils/commonUtils';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import ProfileRatingCard from '@components/ProfileRatingCard';
import Button from '@components/Button';
import { goBack, push } from '@utils/navUtils';
import { useSendbirdChatInfo } from '@redux/hooks/useSendbirdChatInfo';
import * as screens from '@constants/screens';
import { FriendListTypes } from '../../../types/common';
import { ContactsData } from '../../../data/DummyDataList';
import { selectedContactTypeProps } from '../types';
import { inviteFriendsStyles } from './styles';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const InviteFriends = () => {
  const { setFriendListInfo, friendListInfo } = useSendbirdChatInfo();

  const [searchText, setSearchText] = useState<string>('');
  const [filteredData, setFilteredData] = useState<FriendListTypes[]>([]);
  const [contactSelected, setContactSelected] = useState<FriendListTypes[]>([]);
  const userProps = useUserTrackingProps();

  useEffect(() => {
    if (ContactsData) {
      setFilteredData(ContactsData);
    }
  }, [ContactsData]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text === '') {
      setFilteredData(ContactsData);
    } else {
      const filtered = ContactsData?.filter(court =>
        court?.name.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredData(filtered);
    }
  };
  const selectContact = (user: selectedContactTypeProps) => {
    if (contactSelected?.some(item => item.userId === user?.userId)) {
      setContactSelected(prevItems =>
        prevItems.filter(item => item.userId !== user?.userId),
      );
    } else {
      let updateContactObj = {
        name: user.userName ?? '',
        profileUrl: '',
        userId: user?.userId,
        inviteAccepted: false,
      };
      setContactSelected(prevItems => [...prevItems, updateContactObj]);
    }
  };

  const onCancelPress = () => {
    goBack();
  };

  const _handleInviteFriends = () => {
    setFriendListInfo(contactSelected);
    push(screens.INVITE_FRIEND_SUCCESS, {
      inviteContactList: contactSelected,
    });
    amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
      screenName: screens.INVITE_FRIENDS,
    });
  };

  const ifButtonDisabled = () => {
    if (contactSelected?.length === Length.length0) {
      return true;
    }
    return false;
  };

  const renderItem = ({ item }: { item: FriendListTypes }) => {
    const userDetails = {
      userName: item?.name,
      userId: item?.userId,
    };
    const isSelected = contactSelected?.some(
      val => item.userId === val?.userId,
    );
    const preSelected = friendListInfo?.some(
      val => item.userId === val?.userId,
    );
    return (
      <ProfileRatingCard
        userDetails={userDetails}
        showSelector={true}
        isSelected={isSelected}
        isAlreadySelected={preSelected}
        showRating={false}
        profileImageStyle={inviteFriendsStyles.profileImage}
        style={inviteFriendsStyles.contactContainer}
        nameTextStyle={inviteFriendsStyles.contactName}
        isContacts
        onSelectContact={selectContact}
      />
    );
  };

  return (
    <TouchableWithoutFeedback accessible={false} onPress={Keyboard.dismiss}>
      <CommonSafeAreaView style={inviteFriendsStyles.safeAreaContainer}>
        <View style={inviteFriendsStyles.container}>
          <View>
            <Text
              style={inviteFriendsStyles.inviteFriendsText}
              fontSize={rf(FontSizes.fontLarge6)}
              fontFamily={Fonts.workSansMedium}
              content={'Labels.chatFeed.inviteFriends'}
            />
            <View style={inviteFriendsStyles.searchContainer}>
              <Text
                style={inviteFriendsStyles.searchContactText}
                fontSize={rf(FontSizes.fontMedium1)}
                fontFamily={Fonts.workSansMedium}
                content={'Labels.chatFeed.searchMyContacts'}
              />
              <SearchBar
                searchText={searchText}
                handleSearch={handleSearch}
                placeHolder={'Labels.chatFeed.searchName'}
              />
            </View>
          </View>
          <View style={inviteFriendsStyles.bottomContainer}>
            <Text
              style={inviteFriendsStyles.contactsText}
              fontSize={rf(FontSizes.fontMedium5)}
              fontFamily={Fonts.workSansMedium}
              content={'Labels.chatFeed.contacts'}
            />
            <FlatList
              data={filteredData}
              keyExtractor={(_, index) => index?.toString()}
              renderItem={renderItem}
            />
            <View style={inviteFriendsStyles.buttonContainer}>
              <Button
                width={Percentages.percent45}
                title={'Buttons.CANCEL'}
                role={ButtonRole.transparentContainerYellow}
                color={Color.white}
                onPress={onCancelPress}
              />
              <Button
                width={Percentages.percent45}
                color={Color.chineseBlack}
                title={'Buttons.INVITE'}
                role={
                  ifButtonDisabled() ? ButtonRole.default : ButtonRole.primary
                }
                disabled={ifButtonDisabled()}
                onPress={_handleInviteFriends}
              />
            </View>
          </View>
        </View>
      </CommonSafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default InviteFriends;
