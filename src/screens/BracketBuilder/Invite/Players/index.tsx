import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Keyboard,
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
  ExpireLinkInTwoDays,
  Fonts,
  FontSizes,
  Length,
  Timeout,
} from '@constants/common';
import PaginationFooter from '@components/PaginationFooter';
import { Status } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { FriendsDataPropType } from '@screens/BracketBuilder/types';
import { t } from 'i18next';
import { FontWeight } from '@constants/common';
import { friendListStyles } from './styles';
import usePickleballSearchPlayer from '@redux/hooks/usePickleballSearchPlayers';
import { useDispatch } from 'react-redux';
import { resetGameInviteData } from '@redux/reducers/inviteToGameSlice';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { fixUserDuprRating, getUserAddress } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import { useIsFocused } from '@react-navigation/native';
import { useTinyUrl } from '@redux/hooks/useTinyUrl';
import { PickupGameLink } from '../../../../data/DummyDataList';
import ManualInviteGameModal from '../ManualInviteGameModal';
import { clearShareUrl } from '@redux/reducers/tinyUrlSlice';
import { useTheme } from '@styles/theme/ThemeProvider';

const InvitePlayers = ({
  route,
}: {
  route: { params: { userId: number; gameId: string; gameDayId: string } };
}) => {
  const { gameId, gameDayId, userId } = route.params;
  const isFocused = useIsFocused();
  const { getPickupGameData } = useGetPickupGameDetails();
  const dispatch = useDispatch();
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);
  const [invitedFriendData, setInvitedFriendData] = useState({});
  const [isSheetVisible, setSheetVisible] = useState<boolean>(false);

  const [isNoApiCall, setIsNoApiCall] = useState(false);
  const [rerenderFlag, setRerenderFlag] = useState(false);

  const { theme } = useTheme();
  const playerSearchModalStyles = createPlayerSearchModalStyles(theme);

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const { gameInviteData, pickupGameInviteFriends } = useGameInvite();

  const updateInvitationStatus = (newData: FriendsDataPropType) => {
    setFilteredList(prevList =>
      prevList.map(item =>
        item.uuid === newData?.uuid ? { ...item, is_invited: true } : item,
      ),
    );
    setRerenderFlag(prev => !prev);
  };

  useEffect(() => {
    if (gameInviteData === Status.SUCCESS && invitedFriendData?.uuid) {
      updateInvitationStatus(invitedFriendData as FriendsDataPropType);
      dispatch(resetGameInviteData());
    }
  }, [gameInviteData, invitedFriendData]);

  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');

  const onEndReachedCalledDuringMomentum = useRef(false);

  const {
    pickleballPlayerData,
    getPickleballPlayerList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setPage,
    loading,
  } = usePickleballSearchPlayer();

  const [location, setLocation] = useState(null);
  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });

  const [searchParams, setSearchParam] = useState({
    lat: location?.latitude,
    long: location?.longitude,
    game_id: gameId,
    game_day_id: gameDayId,
  });

  const [isManualInvite, setIsManualInvite] = useState(false);
  const { generateTinyUrl, shareUrl } = useTinyUrl();

  useEffect(() => {
    setSearchParam({
      lat: location?.latitude,
      long: location?.longitude,
      game_id: gameId,
      game_day_id: gameDayId,
    });
  }, [location?.latitude, location?.longitude]);

  useEffect(() => {
    setFilteredList(pickleballPlayerData);
  }, [pickleballPlayerData]);

  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const updateDebouncedText = useCallback(() => {
    if (!isNoApiCall) {
      setDebouncedSearchText(searchText);
    }
  }, [searchText]);

  useEffect(() => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    debounceTimeout.current = setTimeout(
      updateDebouncedText,
      Timeout.timeout1point5Sec,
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
    setIsNoApiCall(false);
    setSearchText(q);
  };

  useEffect(() => {
    if (!isLocationFetching && location?.latitude) {
      getPickleballPlayerList(page, debouncedSearchText, searchParams);
    }
  }, [page, isLocationFetching, location]);

  useEffect(() => {
    if (!isLocationFetching && location?.latitude) {
      setPage(CountInt.count1);
      getPickleballPlayerList(
        CountInt.count1,
        debouncedSearchText,
        searchParams,
      );
    }
  }, [
    debouncedSearchText,
    location?.latitude,
    location?.longitude,
    isLocationFetching,
  ]);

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

  const onPressInvite = async () => {
    setIsManualInvite(true);
    generateTinyUrl({
      url: `${PickupGameLink}${gameId}&gameDayId=${gameDayId}&invited_by=${userId}`,
      expire: ExpireLinkInTwoDays,
    });
  };

  useEffect(() => {
    if (isManualInvite && shareUrl) {
      setSheetVisible(true);
    }
  }, [shareUrl]);

  const onCloseSheet = () => {
    setIsManualInvite(false);
    dispatch(clearShareUrl());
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
        onPress={() => {
          Keyboard.dismiss();
          navigate(USER_PROFILE, {
            userId: item.uuid?.toLowerCase(),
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
            content={
              item?.first_name + ' ' + item?.last_name + ' ' + item?.name_suffix
            }
            style={playerSearchModalStyles.searchUsername}
          />
          <Text content={item?.phone} fontSize={FontSizes.fontSmall4} />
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
                color={Color.black}></Text>
            </TouchableOpacity>
          ) : (
            <View style={playerSearchModalStyles.invitedContainer}>
              <Text
                content={'Labels.brackets.friendInvited'}
                fontSize={FontSizes.fontMedium1}
                style={{ fontWeight: FontWeight.medium }}
                color={Color.white}></Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const manualInvite = () => {
    return (
      <>
        <TouchableOpacity onPress={onPressInvite}>
          <Text
            content="Labels.exploreScreen.inviteManually"
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={CountInt.count24}
            color={Color.arcticLime}
            style={friendListStyles.manualInvite}
          />
        </TouchableOpacity>
        {shareUrl && (
          <ManualInviteGameModal
            isSheetVisible={isSheetVisible}
            onCloseSheet={onCloseSheet}
            shareUrl={shareUrl}
          />
        )}
      </>
    );
  };
  const handleClear = () => {
    setIsNoApiCall(true);
    setSearchText('');
  };
  return (
    <CommonSafeAreaView style={friendListStyles.safeAreaContainer}>
      {loading && isFocused && (
        <ActivityIndicatorComponent visible={loading && isFocused} />
      )}
      <View style={playerSearchModalStyles.safeAreaStyles}>
        <View style={friendListStyles.searchContainer}>
          <View style={playerSearchModalStyles.inputContainer}>
            <TextInput
              allowFontScaling={false}
              onChangeText={onChangeText}
              value={searchText}
              placeholder={`${t('Labels.contacts.searchByName')}`}
              placeholderTextColor={Color.aquaMarine1}
              style={playerSearchModalStyles.searchInput}
              autoFocus={true}
            />
          </View>
          {searchText?.length > Length.length0 ? (
            <TouchableOpacity onPress={() => handleClear()}>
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
            contentContainerStyle={{ marginBottom: 10 }}
            ListHeaderComponent={manualInvite}
            ListEmptyComponent={
              <View style={playerSearchModalStyles.emptyListContainer}>
                {/* TODO we will uncomment later after json comment */}
                {/* <Text
                  content={`${t('Labels.brackets.emptyFriendText')}`}
                  style={playerSearchModalStyles.emptyListText}
                /> */}
              </View>
            }
            onEndReachedThreshold={CountInt.count2}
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

export default InvitePlayers;
