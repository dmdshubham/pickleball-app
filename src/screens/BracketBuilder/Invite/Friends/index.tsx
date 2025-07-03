import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Keyboard,
  Pressable,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { CHAT_USER_DEFAULT_PIC, CrossIcon, Search } from '@assets/images';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Dimension,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  PointValue,
  Spacing,
  Timeout,
} from '@constants/common';

import PaginationFooter from '@components/PaginationFooter';
import { Status } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import usePickleballSearchUser from '@redux/hooks/usePickleballSearchUser';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { FriendsDataPropType } from '@screens/BracketBuilder/types';
import { t } from 'i18next';
import { FontWeight } from '../../../../constants/common';
import { friendListStyles } from '../Players/styles';
import { useDispatch } from 'react-redux';
import { resetGameInviteData } from '@redux/reducers/inviteToGameSlice';
import { fixUserDuprRating, getUserAddress, rf } from '@utils/commonUtils';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { USER_PROFILE } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '@styles/theme/ThemeProvider';

const InviteFriends = ({
  route,
}: {
  route: { params: { userId: number; gameId: string; gameDayId: string } };
}) => {
  const { gameId, gameDayId } = route.params;
  const { getPickupGameData } = useGetPickupGameDetails();
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);
  const [invitedFriendData, setInvitedFriendData] = useState({});
  const dispatch = useDispatch();
  const [rerenderFlag, setRerenderFlag] = useState(false);

  const { theme } = useTheme();
  const playerSearchModalStyles = createPlayerSearchModalStyles(theme);

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const { gameInviteData, pickupGameInviteFriends } = useGameInvite();

  const updateInvitationStatus = newData => {
    setFilteredList(prevList =>
      prevList.map(item =>
        item.uuid === newData?.uuid ? { ...item, is_invited: true } : item,
      ),
    );
    setRerenderFlag(prev => !prev);
  };

  useFocusEffect(
    useCallback(() => {
      if (gameInviteData === Status.SUCCESS && invitedFriendData?.uuid) {
        updateInvitationStatus(invitedFriendData as FriendsDataPropType);
        dispatch(resetGameInviteData());
      }
    }, [gameInviteData, invitedFriendData?.uuid]),
  );

  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');

  const onEndReachedCalledDuringMomentum = useRef(false);

  const {
    pickleballUserData,
    getPickleballUserList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setPage,
    loading,
  } = usePickleballSearchUser();

  useEffect(() => {
    setFilteredList(pickleballUserData);
  }, [pickleballUserData]);

  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const updateDebouncedText = useCallback(() => {
    setDebouncedSearchText(searchText);
  }, [searchText]);

  useEffect(() => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(
      updateDebouncedText,
      Timeout.timeoutHalfSec,
    );
    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, [searchText, updateDebouncedText]);

  useEffect(() => {
    loadMoreUser();
  }, []);
  const onChangeText = (text: string) => {
    const q = sanitizeText(text);
    setSearchText(q);
  };

  useEffect(() => {
    getPickleballUserList(page, debouncedSearchText, searchParams);
  }, [page]);

  const [location, setLocation] = useState(null);
  useFetchLocation({ setLocation });

  const searchParams = {
    lat: location?.latitude,
    long: location?.longitude,
    game_id: gameId,
    game_day_id: gameDayId,
  };
  useEffect(() => {
    setPage(CountInt.count1);
    getPickleballUserList(CountInt.count1, debouncedSearchText, searchParams);
  }, [debouncedSearchText]);

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };

  const handleInvite = item => {
    setInvitedFriendData(item);
    pickupGameInviteFriends({
      gameId,
      friends_ids: [item.uuid],
      game_day_id: gameDayId,
    });
  };

  const gameEmptyList = () => {
    return (
      <View style={friendListStyles.listEmptyContainer}>
        <Text
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noFriendsToShowYet"
          fontWeight={FontWeight.medium}
        />
      </View>
    );
  };

  const renderFriends = ({ item }: { item: FriendsDataPropType }) => {
    let profileUrl = item?.profile_image
      ? {
          uri: item?.profile_image,
        }
      : CHAT_USER_DEFAULT_PIC;
    let formattedRating = item?.rating_doubles?.toFixed(CountInt.count3);

    return (
      <TouchableOpacity
        activeOpacity={Opacity.opacity7}
        onPress={() => {
          Keyboard.dismiss();
          navigate(USER_PROFILE, {
            userId: item.uuid,
          });
        }}
        style={playerSearchModalStyles.userItemContainer}>
        <View>
          <Image
            source={profileUrl}
            style={playerSearchModalStyles.searchAvatar}
          />
        </View>
        <View style={playerSearchModalStyles.userInfoContainer}>
          <Text
            content={item?.first_name + ' ' + item?.last_name}
            style={playerSearchModalStyles.searchUsername}
          />
          {item?.phone && (
            <Text content={item?.phone} fontSize={FontSizes.fontSmall4} />
          )}
          <Text
            content={getUserAddress(item)}
            style={playerSearchModalStyles.cityDetail}
          />
          <Text
            content={`D: ${fixUserDuprRating(item?.rating_doubles)}  S: ${fixUserDuprRating(item?.rating_singles)}  SS: ${fixUserDuprRating(item?.rating_skinny_singles)}`}
            fontFamily={Fonts.workSansRegular}
            fontSize={FontSizes.fontSmall4}
            color={Color.aquaMarine1}
            style={playerSearchModalStyles.rattingText}
          />
        </View>
        <View>
          {!item?.is_invited ? (
            <TouchableOpacity
              style={playerSearchModalStyles.inviteContainer}
              onPress={() => handleInvite(item)}>
              <Text
                content={'Labels.brackets.invite'}
                fontSize={FontSizes.fontMedium1}
                style={{ fontWeight: FontWeight.medium }}
                color={Color.black}
              />
            </TouchableOpacity>
          ) : (
            <Pressable style={playerSearchModalStyles.invitedContainer}>
              <Text
                content={'Labels.brackets.friendInvited'}
                fontSize={FontSizes.fontMedium1}
                style={{ fontWeight: FontWeight.medium }}
                color={Color.white}
              />
            </Pressable>
          )}
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <CommonSafeAreaView style={friendListStyles.safeAreaContainer}>
      {loading && <ActivityIndicatorComponent visible={loading} />}
      <View style={playerSearchModalStyles.safeAreaStyles}>
        <View style={friendListStyles.searchContainer}>
          <View style={playerSearchModalStyles.inputContainer}>
            <TextInput
              allowFontScaling={false}
              onChangeText={onChangeText}
              value={searchText}
              placeholder={`${t('Labels.brackets.searchName')}`}
              placeholderTextColor={Color.aquaMarine1}
              style={playerSearchModalStyles.searchInput}
              autoFocus={true}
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
        <View style={playerSearchModalStyles.friendsContainer}>
          <FlatList
            data={filteredList}
            extraData={rerenderFlag}
            keyExtractor={item => item?.uuid}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            scrollEnabled={true}
            renderItem={renderFriends}
            contentContainerStyle={{ marginBottom: Spacing.medium1 }}
            ListEmptyComponent={
              <View style={playerSearchModalStyles.emptyListContainer}>
                {gameEmptyList()}
              </View>
            }
            onEndReachedThreshold={PointValue.point5}
            onEndReached={handleLoadMore}
            onMomentumScrollBegin={resetMomentumFlag}
            ListFooterComponent={() =>
              loadingMore ? <PaginationFooter /> : null
            }
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default InviteFriends;
