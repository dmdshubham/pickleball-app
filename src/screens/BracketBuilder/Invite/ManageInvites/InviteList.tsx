import { CHAT_USER_DEFAULT_PIC, CrossIcon, Search } from '@assets/images';
import { DeleteOutlined } from '@assets/images/deleteOurlined';
import { EditOutlined } from '@assets/images/editOutlined';
import {
  Color,
  CountInt,
  Dimension,
  Height,
  Length,
  PointValue,
  Width,
} from '@constants/common';
// import { MANAGE_INVITES_TABS } from '@constants/enum';
import { t } from 'i18next';
import React, { useCallback, useEffect } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import {
  GestureHandlerRootView,
  TextInput,
} from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, { useAnimatedStyle } from 'react-native-reanimated';
import EmptyListComponent from '../components/EmptyComponent';
// import PhoneUser from '../components/PhoneUser';
import PickleballUser from '../components/PickleballUser';
import { InviteListProps } from './type';
import { navigate } from '@utils/navUtils';
import { GAME_PLAYER_EDIT } from '@constants/screens';
import { useDispatch } from 'react-redux';
import { deleteMember, resetData } from '../reducers/deleteMemberSlice';

import { getGetInvitedList } from './hooks/getGetInvitedList';
import { InvitedListItemProps } from './Types';
import { useFocusEffect } from '@react-navigation/native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { createStyles } from '@screens/EventsTourney/styles';
import { fixUserDuprRating } from '@utils/commonUtils';

const PAGE_LIMIT = CountInt.count10;
const InviteList: React.FC<InviteListProps> = ({
  searchText,
  setSearchText,
  onChangeText,
  styles,
  swipeableRefs,
  theme,
  heading,
  tierId,
  deleteData,
  gameId,
}) => {
  const {
    invitedList,
    page,
    onEndReached,
    loading,
    loadInvited,
    clearInvitedData,
    isLoading,
  } = getGetInvitedList();

  const EventTourneyStyles = createStyles(theme);

  useFocusEffect(
    useCallback(() => {
      loadInvited({
        page: CountInt.count1,
        limit: PAGE_LIMIT,
        id: tierId,
        gameId: gameId,
      });
      return () => {
        clearInvitedData();
        dispatch(resetData());
      };
    }, [deleteData]),
  );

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
      tierId: heading ? heading.match(/\d+/)?.[0] : tierId,
      gameId: gameId,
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

  const renderInviteItem = ({ item }: { item: InvitedListItemProps }) => {
    let content = null;
    // if (item.type === MANAGE_INVITES_TABS.PICKLEBALL) {
    const profileUrl = item?.profile_picture_url
      ? {
          uri: item?.profile_picture_url,
        }
      : CHAT_USER_DEFAULT_PIC;
    content = (
      <View style={styles.userContainer}>
        <PickleballUser
          profileUrl={profileUrl}
          name={`${item.first_name} ${item.last_name}`}
          phone={item.phone}
          city={item.city}
          ratingDoubles={fixUserDuprRating(item.doubles_rating?.toString())}
          ratingSingles={fixUserDuprRating(item.singles_rating?.toString())}
          ratingSkinnySingles={fixUserDuprRating(
            item.skinny_singles_rating?.toString(),
          )}
          checked={false}
          onToggle={() => {}}
          isManageInvites={true}
          isShowCheck={false}
          handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
          {...item}
        />
      </View>
    );
    // } else if (item.type === MANAGE_INVITES_TABS.PHONE) {
    //   content = (
    //     <View
    //       style={{ borderTopColor: theme.colors.border, borderTopWidth: 1 }}>
    //       <PhoneUser
    //         name={`${item.first_name} ${item.last_name}`}
    //         email={item.contact_email}
    //         phone={item.contact_phone}
    //         checked={false}
    //         onToggle={() => {}}
    //         isManageInvites={true}
    //         isShowCheck={false}
    //         handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
    //         {...item}
    //       />
    //     </View>
    //   );
    // }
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
        data={invitedList}
        keyExtractor={item => item.uuid}
        renderItem={renderInviteItem}
        ListEmptyComponent={
          isLoading ? (
            <View
              style={[
                EventTourneyStyles.container,
                EventTourneyStyles.loaderContainer,
              ]}>
              <ActivityIndicatorComponent
                visible
                withModal={false}
                style={EventTourneyStyles.loaderStyle}
                color={theme.colors.loaderColor}
              />
            </View>
          ) : (
            <EmptyListComponent text={t('Labels.brackets.noPlayersFound')} />
          )
        }
        onEndReachedThreshold={PointValue.point2}
        onEndReached={() =>
          !isLoading && !onEndReached && invitedList?.length > CountInt.count0
            ? loadInvited({
                page: page,
                limit: PAGE_LIMIT,
                id: tierId,
                gameId: gameId,
              })
            : null
        }
      />
    </>
  );
};

export default InviteList;
