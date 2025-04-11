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
  Timeout,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { useFocusEffect } from '@react-navigation/native';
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
}: PlayerSearchModalProps) => {
  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);
  const onEndReachedCalledDuringMomentum = useRef(false);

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

  useEffect(() => {
    setFilteredList(pickleballUserData);
  }, [pickleballUserData, loading]);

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
    const q = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    setSearchText(q);
  };

  useFocusEffect(
    useCallback(() => {
      getPickleballUserList(page, debouncedSearchText);
    }, [page]),
  );

  useEffect(() => {
    setPage(CountInt.count1);
    getPickleballUserList(CountInt.count1, debouncedSearchText);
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
          onPressUser && onPressUser(item);
          Keyboard.dismiss();
        }}
        style={playerSearchModalStyles.userItemContainer}>
        <View>
          <Image
            source={profileUrl}
            style={playerSearchModalStyles.searchAvatar}
          />
          <View style={playerSearchModalStyles.rattingView}>
            <Text
              content={formattedRating}
              style={playerSearchModalStyles.rattingText}
            />
          </View>
        </View>
        <View style={playerSearchModalStyles.userInfoContainer}>
          <Text
            content={item?.first_name + ' ' + item?.last_name}
            style={playerSearchModalStyles.searchUsername}
          />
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
      </TouchableOpacity>
    );
  };

  const handleBack = () => {
    onPressArrowLeft();
    setSearchSelectedFriends && setSearchSelectedFriends(selectedFriends);
    setSearchText('');
  };

  let subPlayerName = subPlayerDetails?.name?.split(' ') ?? '';
  return (
    <ModalView
      transparent={false}
      animationType={ANIMATION_TYPE.FADE}
      visible={isVisible}>
      <CommonSafeAreaView style={playerSearchModalStyles.safeAreaStyles}>
        {/* Todo we will fix this later */}
        {/* {loading ? (
          <ActivityIndicatorComponent withModal={true} visible={loading} />
        ) : null} */}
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
              <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
            </TouchableOpacity>
          )}
        </View>
        <View style={playerSearchModalStyles.friendsContainer}>
          {subPlayerDetails ? (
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
              loadingMore ? <PaginationFooter /> : null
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
    </ModalView>
  );
};
export default PlayerSearchModal;
