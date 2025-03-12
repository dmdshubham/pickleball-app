import {
  CHAT_USER_DEFAULT_PIC,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import Button from '@components/Button';
import Text from '@components/Text';
import { ButtonRole, Color } from '@constants/common';
import { t } from 'i18next';
import React, { Fragment, useState } from 'react';
import { FlatList, Image, TouchableOpacity, View } from 'react-native';
import { friendList } from '../../../../data/DummyDataList';
import { Friend, RenderFriendsProps } from '../types';
import { styles } from './styls';
import ComingUp from '@components/ComingUp';

const InviteContacts: React.FC = () => {
  const [selectedFriends, setSelectedFriends] = useState<Friend[]>([]);

  const handleSelectItem = (item: Friend) => {
    setSelectedFriends(prevSelected => {
      const isAlreadySelected = prevSelected.find(
        selectedFriend => selectedFriend.uuid === item.uuid,
      );

      return isAlreadySelected
        ? prevSelected.filter(
            selectedFriend => selectedFriend.uuid !== item.uuid,
          )
        : [...prevSelected, item];
    });
  };

  const renderFriends = ({ item }: RenderFriendsProps) => {
    const profileUrl = item.profile_image
      ? { uri: item.profile_image }
      : CHAT_USER_DEFAULT_PIC;

    return (
      <TouchableOpacity
        onPress={() => handleSelectItem(item)}
        style={styles.userItemContainer}>
        <Image source={profileUrl} style={styles.avatar} />
        <View style={styles.userInfoContainer}>
          <Text
            content={`${item.first_name} ${item.last_name}`}
            style={styles.username}
          />
        </View>
        <Fragment>
          {selectedFriends.some(friend => friend.uuid === item.uuid) ? (
            <RadioSelected />
          ) : (
            <RadioUnseleted />
          )}
        </Fragment>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.friendsContainer}>
      <ComingUp />
      {/* <FlatList
        data={friendList}
        extraData={selectedFriends}
        keyExtractor={item => item.uuid}
        scrollEnabled={true}
        renderItem={renderFriends}
      />
      <Button
        onPress={() => {}}
        style={styles.sendInviteButton}
        color={Color.arcticLime}
        role={ButtonRole.primary}
        title={t('Labels.brackets.sendInvites')}
      /> */}
    </View>
  );
};

export default InviteContacts;
