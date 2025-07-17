import { CHAT_USER_DEFAULT_PIC, CrossIcon, Search } from '@assets/images';
import { DeleteOutlined } from '@assets/images/deleteOurlined';
import { EditOutlined } from '@assets/images/editOutlined';
import { Color, Dimension, Height, Length, Width } from '@constants/common';
import { MANAGE_INVITES_TABS } from '@constants/enum';
import { t } from 'i18next';
import React, { useEffect } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import {
  GestureHandlerRootView,
  TextInput,
} from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, { useAnimatedStyle } from 'react-native-reanimated';
import EmptyListComponent from '../components/EmptyComponent';
import PhoneUser from '../components/PhoneUser';
import PickleballUser from '../components/PickleballUser';
import { InviteListProps } from './type';
import { navigate } from '@utils/navUtils';
import { GAME_PLAYER_EDIT } from '@constants/screens';
import { useDispatch, useSelector } from 'react-redux';
import { deleteMember } from '../reducers/deleteMemberSlice';
import { RootState } from '@redux/store';

const InviteList: React.FC<InviteListProps> = ({
  searchText,
  setSearchText,
  onChangeText,
  styles,
  data,
  swipeableRefs,
  theme,
  heading,
}) => {
  const handleThreeDotPress = (uuid: string) => {
    swipeableRefs.current[uuid]?.openRight();
  };

  const handleEditTier = (item: any) => {
    navigate(GAME_PLAYER_EDIT, {
      heading: heading,
      item: item,
    });
  };
  const dispatch = useDispatch();

  const handleDelete = memberId => {
    const params = {
      memberId: memberId,
      tierId: heading.match(/\d+/)?.[0],
    };
    dispatch(deleteMember(params));
  };

  const RightAction = (_prog: any, drag: any, item: any) => {
    const styleAnimation = useAnimatedStyle(() => ({
      transform: [{ translateX: drag.value + 160 }],
    }));
    return (
      <Reanimated.View style={[styleAnimation, styles.animatedContainer]}>
        <TouchableOpacity
          onPress={() => handleEditTier(item)}
          style={styles.deleteContainer}>
          <EditOutlined
            width={Width.width24}
            height={Height.height24}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDelete(item?.uuid)}
          style={styles.editContainer}>
          <DeleteOutlined
            width={Width.width24}
            height={Height.height24}
            pathFill={Color.swipeRed}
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
          renderRightActions={(_prog: any, drag: any) =>
            RightAction(_prog, drag, item)
          }>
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
