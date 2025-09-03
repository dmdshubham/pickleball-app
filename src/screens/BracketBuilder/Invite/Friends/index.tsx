import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Keyboard,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { CHAT_USER_DEFAULT_PIC, CrossIcon, Search } from '@assets/images';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import {
  ButtonRole,
  Color,
  CountInt,
  Dimension,
  Length,
  Opacity,
  Percentages,
  PointValue,
  Spacing,
  TimeInSeconds,
  Timeout,
  ToastEnumType,
} from '@constants/common';

import ActivityIndicatorComponent from '@components/ActivityIndicator';
import PaginationFooter from '@components/PaginationFooter';
import { USER_PROFILE } from '@constants/screens';
import { Status } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useFocusEffect } from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import usePickleballSearchUser from '@redux/hooks/usePickleballSearchUser';
import { resetGameInviteData } from '@redux/reducers/inviteToGameSlice';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { FriendsDataPropType } from '@screens/BracketBuilder/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import {
  areArraysEqual,
  fixUserDuprRating,
  getUserAddress,
  rh,
} from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import EmptyListComponent from '../components/EmptyComponent';
import PickleballUser from '../components/PickleballUser';
import { createStyles } from '../Players/styles';
import { InviteProps } from '../types';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { inviteMembers } from '../reducers/inviteMembersSlice';
import { ShowGlobalToast } from '@utils/toastProvider';

const InviteFriends: React.FC<InviteProps> = ({
  gameId,
  gameDayId,
  tierId,
  data,
  playerIdLoading,
  isChanged,
  setIsChanged,
}) => {
  const { getPickupGameData } = useGetPickupGameDetails();
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);
  const [invitedFriendData, setInvitedFriendData] = useState({});
  const dispatch = useDispatch();
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);

  const { theme } = useTheme();
  const friendListStyles = createStyles(theme);
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);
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

  const saveInvitePlayer = () => {
    if (isChanged) {
      const params = {
        tierId: tierId,
        group_ids: data?.group_ids ? data?.group_ids : [],
        member_ids: [...new Set([...selectedFriends])],
        gameId: gameId,
      };
      setSearchText('');
      dispatch(inviteMembers(params));
    } else {
      setSearchText('');
      ShowGlobalToast(
        'Labels.brackets.selectPlayer',
        ToastEnumType.info,
        TimeInSeconds.TIME_1000,
        ToastEnumType.modal,
      );
    }
  };

  useEffect(() => {
    setSelectedFriends([...data?.member_ids]);
  }, [data]);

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

  useEffect(() => {
    if (areArraysEqual(data?.member_ids, selectedFriends)) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [data?.member_ids, selectedFriends]);

  const handleCheckBoxToggle = (uuid: string) => {
    setIsChanged(true);
    setSelectedFriends(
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
    const isChecked = selectedFriends.includes(item?.uuid);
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
        onToggle={() => handleCheckBoxToggle(item.uuid)}
        onPress={() => {
          Keyboard.dismiss();
          navigate(USER_PROFILE, { userId: item.uuid });
        }}
      />
    );
  };
  return (
    <CommonSafeAreaView>
      {loading ||
        (playerIdLoading && (
          <ActivityIndicatorComponent visible={loading || playerIdLoading} />
        ))}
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
              !loading &&
              filteredList?.length === 0 && (
                <EmptyListComponent
                  text={'Labels.brackets.noFriendsToShowYet'}
                />
              )
            }
            ItemSeparatorComponent={() => (
              <View style={playerSearchModalStyles.separator} />
            )}
            onEndReachedThreshold={PointValue.point5}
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
          title={Buttons.SAVE}
          style={[
            { height: rh(Spacing.large2) },
            isDisabled && { opacity: Opacity.opacity5 },
          ]}
          role={ButtonRole.primary}
          onPress={() => saveInvitePlayer()}
          disabled={isDisabled}
          titleStyle={friendListStyles.textColor}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default InviteFriends;
