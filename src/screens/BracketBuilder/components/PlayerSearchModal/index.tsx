import {
  Image,
  Keyboard,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  ArrowLeft,
  CHAT_USER_DEFAULT_PIC,
  CrossIcon,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ModalView from '@components/ModalView';
import PaginationFooter from '@components/PaginationFooter';
import Text from '@components/Text';
import {
  ButtonRole,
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
import { ANIMATION_TYPE } from '@constants/enum';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import usePickleballSearchUser from '@redux/hooks/usePickleballSearchUser';
import { playerSearchModalStyles } from '@screens/BracketBuilder/styles';
import {
  FriendsDataPropType,
  PlayerSearchModalProps,
} from '@screens/BracketBuilder/types';
import globalStyles from '@styles/globalStyles';
import { rf } from '@utils/commonUtils';
import { t } from 'i18next';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { FlatList } from 'react-native-gesture-handler';
import PlayerStatusBadge from '../PlayerStatusBadge';
import usePickleballSearchPlayer from '@redux/hooks/usePickleballSearchPlayers';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const PlayerSearchModal = ({
  onPressNext,
  onPressUser,
  onPressArrowLeft,
  isVisible,
  selectedUser,
  isMultiSelect = true,
  subPlayerDetails,
  onPressBlankSubstitution,
  setSearchSelectedFriends,
  selectedFriends,
  isShowAddButton,
  onPressAdd,
  addedPlayers,
  isShowUnnamedSub = true,
  isPickleBallPlayerSearch = false,
}: PlayerSearchModalProps) => {
  const isFocused = useIsFocused();
  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);
  const onEndReachedCalledDuringMomentum = useRef(false);

  useEffect(() => {
    setSearchText('');
  }, [isFocused]);

  const {
    pickleballUserData,
    loading,
    getPickleballUserList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setPage,
  } = usePickleballSearchUser();

  const {
    pickleballPlayerData,
    getPickleballPlayerList,
    hasMoreData: hasMorePlayerData,
    loadingMore: isLoadingMore,
    loadMoreUser: isLoadMoreUser,
    page: isPage,
    setPage: isSetPage,
    loading: isLoading,
  } = usePickleballSearchPlayer();

  useEffect(() => {
    if (isPickleBallPlayerSearch) {
      setFilteredList(pickleballPlayerData);
    } else {
      setFilteredList(pickleballUserData);
    }
  }, [
    pickleballUserData,
    loading,
    isLoading,
    pickleballPlayerData,
    isPickleBallPlayerSearch,
  ]);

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
    if (isPickleBallPlayerSearch) {
      isLoadMoreUser();
    } else {
      loadMoreUser();
    }
  }, [isPickleBallPlayerSearch]);

  const onChangeText = (text: string) => {
    const q = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    setSearchText(q);
  };

  useFocusEffect(
    useCallback(() => {
      if (isPickleBallPlayerSearch) {
        getPickleballPlayerList(isPage, debouncedSearchText);
      } else {
        getPickleballUserList(page, debouncedSearchText);
      }
    }, [page, isPage, isPickleBallPlayerSearch]),
  );

  useEffect(() => {
    if (isPickleBallPlayerSearch) {
      isSetPage(CountInt.count1);
      getPickleballPlayerList(CountInt.count1, debouncedSearchText);
    } else {
      setPage(CountInt.count1);
      getPickleballUserList(CountInt.count1, debouncedSearchText);
    }
  }, [debouncedSearchText, isPickleBallPlayerSearch]);

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const handleLoadMore = () => {
    if (isPickleBallPlayerSearch) {
      if (hasMorePlayerData && !isLoadingMore) {
        onEndReachedCalledDuringMomentum.current = true;
        isLoadMoreUser();
      }
    } else {
      if (hasMoreData && !loadingMore) {
        onEndReachedCalledDuringMomentum.current = true;
        loadMoreUser();
      }
    }
  };

  const renderFriends = ({ item }: { item: FriendsDataPropType }) => {
    let profileUrl = item?.profile_image
      ? {
          uri: item?.profile_image,
        }
      : CHAT_USER_DEFAULT_PIC;
    const playersAdded = addedPlayers.includes(item.uuid);

    return (
      <TouchableOpacity
        activeOpacity={Opacity.opacity8}
        disabled={!subPlayerDetails || playersAdded}
        onPress={() => {
          if (subPlayerDetails) {
            setSearchText('');
            onPressUser && onPressUser(item);
            Keyboard.dismiss();
          }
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
          {item?.phone && (
            <Text
              content={item?.phone}
              lineHeight={Spacing.large2}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
            />
          )}
          <Text
            content={
              item?.city +
              (item?.city ? ', ' : '') +
              item?.state_abbreviation +
              (item?.state_abbreviation ? ', ' : '') +
              item?.country_abbreviation
            }
            style={playerSearchModalStyles.cityDetail}
          />
          <View style={playerSearchModalStyles.rattingView}>
            <Text
              content={`D: ${item?.rating_doubles?.toFixed(CountInt.count3)}`}
              style={playerSearchModalStyles.rattingText}
            />
            <Text
              content={`S: ${item?.rating_singles?.toFixed(CountInt.count3)}`}
              style={playerSearchModalStyles.rattingText}
            />
            <Text
              content={`SS: ${item?.rating_skinny_singles?.toFixed(CountInt.count3)}`}
              style={playerSearchModalStyles.rattingText}
            />
          </View>
        </View>
        {isMultiSelect && (
          <View style={playerSearchModalStyles.marginRightMedium1}>
            {selectedUser?.some(friend => friend?.uuid === item?.uuid) ? (
              <RadioSelected />
            ) : (
              <RadioUnseleted />
            )}
          </View>
        )}
        {isShowAddButton && (
          <Button
            activeOpacity={Opacity.opacity7}
            disabled={playersAdded}
            onPress={() => {
              setSearchText('');
              if (onPressAdd) {
                onPressAdd(item);
              }
            }}
            title={playersAdded ? 'Buttons.ADDED' : 'Buttons.ADD'}
            role={
              playersAdded
                ? ButtonRole.transparentContainerActiveGreen
                : ButtonRole.primary
            }
            style={playerSearchModalStyles.addButtonStyle}
            titleStyle={playerSearchModalStyles.addButtonText}
            color={Color.white}
          />
        )}
        {!isShowAddButton && playersAdded && (
          <Text
            content="Playing"
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            color={Color.gray}
            lineHeight={Spacing.large3}
          />
        )}
      </TouchableOpacity>
    );
  };

  const handleBack = () => {
    setSearchText('');
    onPressArrowLeft();
    setSearchSelectedFriends && setSearchSelectedFriends(selectedFriends);
  };

  let subPlayerName = subPlayerDetails?.name?.split(' ') ?? '';

  const showIndicator = isPickleBallPlayerSearch ? isLoading : loading;
  return (
    <ModalView
      transparent={false}
      animationType={ANIMATION_TYPE.FADE}
      style={playerSearchModalStyles.safeAreaStyles}
      visible={isVisible}>
      {showIndicator ? (
        <View style={playerSearchModalStyles.absoluteView}>
          <ActivityIndicatorComponent
            withModal={false}
            visible={showIndicator}
          />
        </View>
      ) : (
        <CommonSafeAreaView style={playerSearchModalStyles.safeAreaStyles}>
          {subPlayerDetails && (
            <PlayerStatusBadge
              profileUrl={subPlayerDetails.profile}
              disabledTextButton={false}
              subTitle={subPlayerName[CountInt.count1]}
              title={subPlayerName[CountInt.count0]}
              onPress={() => {
                onPressArrowLeft();
                setSearchText('');
              }}
              buttonTitle="Buttons.CANCEL"
            />
          )}
          <View style={playerSearchModalStyles.searchContainer}>
            <TouchableOpacity onPress={handleBack}>
              <ArrowLeft style={globalStyles.marginRight12} />
            </TouchableOpacity>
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
            {searchText?.length > Length.length0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <CrossIcon
                  height={Dimension.xSmall1}
                  width={Dimension.xSmall1}
                />
              </TouchableOpacity>
            )}
          </View>
          <View style={playerSearchModalStyles.friendsContainer}>
            {isShowUnnamedSub && subPlayerDetails ? (
              <TouchableOpacity
                activeOpacity={Opacity.opacity7}
                onPress={() => {
                  onPressBlankSubstitution && onPressBlankSubstitution();
                  setSearchText('');
                }}
                style={playerSearchModalStyles.blackSubstitutionStyle}>
                <Text
                  fontFamily={Fonts.sfProRegular}
                  fontSize={rf(FontSizes.fontMedium1)}
                  content={'Labels.brackets.unnamedSubstitution'}
                />
                <Text
                  fontFamily={Fonts.sfProRegular}
                  fontSize={rf(FontSizes.fontMedium1)}
                  content={'Labels.brackets.sub'}
                />
              </TouchableOpacity>
            ) : null}
            <FlatList
              data={filteredList}
              extraData={filteredList}
              keyExtractor={(_, index) => index?.toString()}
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
                style={playerSearchModalStyles.emptyListText}
              /> */}
                </View>
              }
              onEndReachedThreshold={PointValue.point5}
              onEndReached={handleLoadMore}
              onMomentumScrollBegin={resetMomentumFlag}
              ListFooterComponent={() =>
                loadingMore || isLoadingMore ? <PaginationFooter /> : null
              }
            />
            {isMultiSelect && (
              <Button
                onPress={() => {
                  if (onPressNext) {
                    onPressNext();
                    setSearchText('');
                  }
                }}
                role={
                  !selectedUser?.length > CountInt.count0
                    ? ButtonRole.default
                    : ButtonRole.primary
                }
                title={'Buttons.NEXT'}
                disabled={!selectedUser?.length > CountInt.count0}
              />
            )}
          </View>
        </CommonSafeAreaView>
      )}
    </ModalView>
  );
};
export default PlayerSearchModal;
