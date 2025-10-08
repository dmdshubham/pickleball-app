import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, Keyboard, TouchableOpacity, View } from 'react-native';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  ExpireLinkInTwoDays,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  TimeInSeconds,
  Timeout,
  ToastEnumType,
  Alignment,
} from '@constants/common';
import PaginationFooter from '@components/PaginationFooter';
import { Status } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { FriendsDataPropType } from '@screens/BracketBuilder/types';
import { t } from 'i18next';
import { createStyles } from './styles';
import usePickleballSearchPlayer from '@redux/hooks/usePickleballSearchPlayers';
import { useDispatch, useSelector } from 'react-redux';
import { resetGameInviteData } from '@redux/reducers/inviteToGameSlice';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  areArraysEqual,
  fixUserDuprRating,
  getUserAddress,
  rh,
} from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { USER_PROFILE } from '@constants/screens';
import { useIsFocused } from '@react-navigation/native';
import { useTinyUrl } from '@redux/hooks/useTinyUrl';
import { PickupGameLink } from '../../../../data/DummyDataList';
import ManualInviteGameModal from '../ManualInviteGameModal';
import { clearShareUrl } from '@redux/reducers/tinyUrlSlice';
import { InviteProps } from '../types';
import { useTheme } from '@styles/theme/ThemeProvider';
import PickleballUser from '../components/PickleballUser';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { inviteMembers } from '../reducers/inviteMembersSlice';
import { ShowGlobalToast } from '@utils/toastProvider';
import InviteSearchBar from '../components/InviteSearchBar';
import { RootState } from '@redux/store';
import globalStyles from '@styles/globalStyles';
import { createStyles as mainStyles } from '../style';
const InvitePlayers: React.FC<InviteProps> = ({
  userId,
  gameId,
  gameDayId,
  tierId,
  data,
  playerIdLoading,
  isChanged,
  setIsChanged,
  saveInvite,
  handleContinue,
  handleSkip,
}) => {
  const isFocused = useIsFocused();
  const { getPickupGameData } = useGetPickupGameDetails();
  const dispatch = useDispatch();
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);
  const [invitedFriendData, setInvitedFriendData] = useState({});
  const [isSheetVisible, setSheetVisible] = useState<boolean>(false);

  const [isNoApiCall, setIsNoApiCall] = useState(false);
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);

  const { theme } = useTheme();
  const friendListStyles = createStyles(theme);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
  const playerSearchModalStyles = createPlayerSearchModalStyles(theme);
  useEffect(() => {
    if (isChanged) {
      saveInvitePlayer();
    }
  }, [saveInvite]);
  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);
  const { gameInviteData, pickupGameInviteFriends } = useGameInvite();
  const { data: inviteMembersData, loading: inviteMembersLoading } =
    useSelector((state: RootState) => state.reducer.inviteMembersSlice);

  const updateInvitationStatus = (newData: FriendsDataPropType) => {
    setFilteredList(prevList =>
      prevList.map(item =>
        item.uuid === newData?.uuid ? { ...item, is_invited: true } : item,
      ),
    );
    setRerenderFlag(prev => !prev);
  };
  const outerStyle = mainStyles(theme);

  useEffect(() => {
    if (gameInviteData === Status.SUCCESS && invitedFriendData?.uuid) {
      updateInvitationStatus(invitedFriendData as FriendsDataPropType);
      dispatch(resetGameInviteData());
    }
  }, [gameInviteData, invitedFriendData]);

  useEffect(() => {
    if (inviteMembersData && !inviteMembersLoading) {
      setTimeout(() => {
        handleClear();
      }, Timeout.timeout100);
    }
  }, [inviteMembersData, inviteMembersLoading]);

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
      if (debouncedSearchText.length >= CountInt.count2) {
        getPickleballPlayerList(
          CountInt.count1,
          debouncedSearchText,
          searchParams,
        );
      }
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
  const saveInvitePlayer = () => {
    Keyboard?.dismiss();
    if (isChanged) {
      const params = {
        tierId: tierId,
        group_ids: data?.group_ids ? [...data?.group_ids] : [],
        member_ids: [...new Set([...selectedPlayers])],
        gameId: gameId,
      };
      dispatch(inviteMembers(params));
    } else {
      ShowGlobalToast(
        'Labels.brackets.selectPlayer',
        ToastEnumType.info,
        TimeInSeconds.TIME_1000,
        ToastEnumType.modal,
      );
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

  useEffect(() => {
    setSelectedPlayers([...data?.member_ids]);
  }, [data]);

  useEffect(() => {
    if (areArraysEqual(data?.member_ids, selectedPlayers)) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [data?.member_ids, selectedPlayers]);

  const handleCheckBoxToggle = (uuid: string) => {
    setIsChanged(true);
    setSelectedPlayers(
      prev =>
        prev.includes(uuid)
          ? prev.filter(id => id !== uuid) // deselect if already selected
          : [...prev, uuid], // select if not selected
    );
  };

  const renderFriends = ({ item }: { item: FriendsDataPropType }) => {
    const profileUrl = item?.profile_image
      ? {
          uri: item?.profile_image,
        }
      : CHAT_USER_DEFAULT_PIC;
    const isChecked = selectedPlayers.includes(item?.uuid);
    return (
      <PickleballUser
        profileUrl={profileUrl}
        name={item?.first_name + ' ' + item?.last_name}
        phone={item?.phone}
        city={getUserAddress(item)}
        ratingDoubles={fixUserDuprRating(item?.rating_doubles)}
        ratingSingles={fixUserDuprRating(item?.rating_singles)}
        ratingSkinnySingles={fixUserDuprRating(item?.rating_skinny_singles)}
        checked={isChecked}
        disabled={!!item?.is_invited}
        onToggle={() => {
          Keyboard?.dismiss();
          handleCheckBoxToggle(item.uuid);
        }}
        onPress={() => {
          Keyboard.dismiss();
          navigate(USER_PROFILE, { userId: item.uuid });
        }}
      />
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
    setDebouncedSearchText('');
    setPage(CountInt.count1);
    if (!isLocationFetching && location?.latitude) {
      getPickleballPlayerList(CountInt.count1, '', searchParams);
    }
  };
  return (
    <CommonSafeAreaView>
      {(loading || playerIdLoading) && isFocused && (
        <ActivityIndicatorComponent
          visible={(loading || playerIdLoading) && isFocused}
        />
      )}
      <View style={playerSearchModalStyles.safeAreaStyles}>
        <InviteSearchBar
          searchText={searchText}
          onChangeText={onChangeText}
          onClearSearch={() => handleClear()}
          placeholder={`${t('Labels.contacts.searchByName')}`}
        />
        <View style={playerSearchModalStyles.friendsContainer}>
          <FlatList
            data={filteredList}
            extraData={rerenderFlag}
            keyExtractor={(item, index) => item?.uuid + index}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            scrollEnabled={true}
            renderItem={renderFriends}
            contentContainerStyle={{ marginBottom: 10 }}
            ListEmptyComponent={
              <View style={playerSearchModalStyles.emptyListContainer}>
                {/* TODO we will uncomment later after json comment */}
                {/* <Text
                  content={`${t('Labels.brackets.emptyFriendText')}`}
                  style={styles.emptyListText}
                /> */}
              </View>
            }
            ItemSeparatorComponent={() => (
              <View style={playerSearchModalStyles.separator} />
            )}
            onEndReachedThreshold={CountInt.count2}
            onEndReached={handleLoadMore}
            onMomentumScrollBegin={resetMomentumFlag}
            ListFooterComponent={() =>
              loadingMore ? <PaginationFooter /> : null
            }
          />
        </View>
      </View>
      <View style={friendListStyles.continueButtonWrapper}>
        <Button
          width={Percentages.hundred}
          title={Buttons.CONTINUE}
          style={[{ height: rh(Spacing.large2) }]}
          role={ButtonRole.primary}
          onPress={() => handleContinue()}
          titleStyle={friendListStyles.textColor}
        />

        <TouchableOpacity
          onPress={() => handleSkip()}
          style={[globalStyles.marginTop8, { alignSelf: Alignment.center }]}>
          <Text
            content={'Labels.contacts.skip'}
            style={outerStyle.skipButton}
          />
        </TouchableOpacity>
      </View>
    </CommonSafeAreaView>
  );
};

export default InvitePlayers;
