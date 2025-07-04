/* eslint-disable indent */
import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import {
  CrossIcon,
  Search,
  CHAT_USER_DEFAULT_PIC,
  DeleteTrashIcon,
  ProfileEdit,
} from '@assets/images';
import { Color, Dimension, Height, Length, Width } from '@constants/common';
import PickleballUser from '../components/PickleballUser';
import PhoneUser from '../components/PhoneUser';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, { useAnimatedStyle } from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { t } from 'i18next';
import { InviteListProps } from './type';
import { MANAGE_INVITES_TABS } from '@constants/enum';
import EmptyListComponent from '../components/EmptyComponent';

const InviteList: React.FC<InviteListProps> = ({
  searchText,
  setSearchText,
  onChangeText,
  styles,
  data,
  swipeableRefs,
  theme,
}) => {
  const handleThreeDotPress = (uuid: string) => {
    swipeableRefs.current[uuid]?.openRight();
  };

  const RightAction = (_prog: any, drag: any) => {
    const styleAnimation = useAnimatedStyle(() => ({
      transform: [{ translateX: drag.value + 160 }],
    }));
    return (
      <Reanimated.View style={[styleAnimation, styles.animatedContainer]}>
        <TouchableOpacity onPress={() => {}} style={styles.deleteContainer}>
          <DeleteTrashIcon
            width={Width.width24}
            height={Height.height24}
            pathFill={Color.swipeRed}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {}} style={styles.editContainer}>
          <ProfileEdit
            width={Width.width24}
            height={Height.height24}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
      </Reanimated.View>
    );
  };

  const renderInviteItem = ({ item }: { item: any }) => {
    let content = null;
    if (item.type === MANAGE_INVITES_TABS.PICKLEBALL) {
      const profileUrl = item?.profile_image
        ? {
            uri: item?.profile_image,
          }
        : CHAT_USER_DEFAULT_PIC;
      content = (
        <View style={styles.userContainer}>
          <PickleballUser
            profileUrl={profileUrl}
            name={`${item.first_name} ${item.last_name}`}
            phone={item.phone}
            city={item.city}
            ratingDoubles={item.rating_doubles?.toString()}
            ratingSingles={item.rating_singles?.toString()}
            ratingSkinnySingles={item.rating_skinny_singles?.toString()}
            checked={false}
            onToggle={() => {}}
            isManageInvites={true}
            isShowCheck={false}
            handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
            {...item}
          />
        </View>
      );
    } else if (item.type === MANAGE_INVITES_TABS.PHONE) {
      content = (
        <View
          style={{ borderTopColor: theme.colors.border, borderTopWidth: 1 }}>
          <PhoneUser
            name={`${item.first_name} ${item.last_name}`}
            email={item.contact_email}
            phone={item.contact_phone}
            checked={false}
            onToggle={() => {}}
            isManageInvites={true}
            isShowCheck={false}
            handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
            {...item}
          />
        </View>
      );
    }
    return (
      <GestureHandlerRootView>
        <ReanimatedSwipeable
          ref={ref => {
            if (ref) {
              swipeableRefs.current[item.uuid] = ref;
            }
          }}
          friction={2}
          enableTrackpadTwoFingerGesture
          rightThreshold={40}
          renderRightActions={RightAction}>
          {content}
        </ReanimatedSwipeable>
      </GestureHandlerRootView>
    );
  };

  return (
    <>
      <View style={styles.searchContainer}>
        <View style={styles.inputContainer}>
          <TextInput
            allowFontScaling={false}
            onChangeText={onChangeText}
            value={searchText}
            placeholder={`${t('Placeholders.SEARCH')}`}
            placeholderTextColor={Color.aquaMarine1}
            style={styles.searchInput}
            autoFocus={false}
          />
        </View>
        {searchText?.length > Length.length0 ? (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
          </TouchableOpacity>
        ) : (
          <Search />
        )}
      </View>
      <FlatList
        data={data}
        keyExtractor={item => item.uuid}
        renderItem={renderInviteItem}
        ListEmptyComponent={
          <EmptyListComponent text={t('Labels.brackets.noPlayersFound')} />
        }
      />
    </>
  );
};

export default InviteList;
