import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Keyboard,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';

import {
  ArrowLeft,
  CHAT_USER_DEFAULT_PIC,
  CrossIcon,
  RadioSelected,
  RadioUnseleted,
  Search,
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
  LoaderSize,
  Opacity,
  PointValue,
  Spacing,
  Timeout,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import { useIsFocused } from '@react-navigation/native';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import {
  FriendsDataPropType,
  PlayerSearchModalProps,
} from '@screens/BracketBuilder/types';
import globalStyles from '@styles/globalStyles';
import { fixUserDuprRating, getUserAddress, rf } from '@utils/commonUtils';
import { t } from 'i18next';
import PlayerStatusBadge from '../PlayerStatusBadge';
import { fetchPickleBallPlayers } from '@redux/reducers/bracketsSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { Status } from '@enums/ENUM';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useTheme } from '@styles/theme/ThemeProvider';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';

interface SearchPlayersApiParams {
  currentPage: number;
  searchQuery?: string;
  params?: {
    lat?: number;
    long?: number;
    game_id?: number | string;
    game_day_id?: number | string;
  };
}

interface LocationTypeProps {
  latitude: number;
  latitudeDelta: number;
  longitude: number;
  longitudeDelta: number;
  timeZone: string;
}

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
}: PlayerSearchModalProps) => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch<AppDispatch>();
  const [location, setLocation] = useState<LocationTypeProps | null>(null);
  useFetchLocation({
    setLocation,
  });
  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);
  const onEndReachedCalledDuringMomentum = useRef(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  const [totalRecords, setTotalRecords] = useState<number>(0);

  const { theme } = useTheme();
  const playerSearchModalStyles = createPlayerSearchModalStyles(theme);

  useEffect(() => {
    setSearchText('');
  }, [isFocused]);

  const _handleSearchPickleBallPlayers = useCallback(
    (data: SearchPlayersApiParams, loading: boolean, isLoadMore: boolean) => {
      setLoading(loading);
      setIsLoadingMore(isLoadMore);

      dispatch(fetchPickleBallPlayers(data))
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            const users = res?.payload?.results?.users || [];
            setFilteredList(prev =>
              data?.currentPage === CountInt.count1
                ? users
                : [...prev, ...users],
            );

            setPage(res.payload?.current_page);
            setTotalRecords(res.payload?.total_records);
          }
        })
        .finally(() => {
          setLoading(false);
          setIsLoadingMore(false);
        });
    },
    [dispatch],
  );

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, Timeout.timeout1point5Sec); // debounce time

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  useEffect(() => {
    if (!isVisible || !location) return;
    if (subPlayerDetails && !debouncedSearchText) {
      return;
    } else {
      _handleSearchPickleBallPlayers(
        {
          currentPage: CountInt.count1,
          searchQuery: debouncedSearchText,
          params: {
            lat: location?.latitude,
            long: location?.longitude,
          },
        },
        true,
        false,
      );
    }
  }, [debouncedSearchText, isVisible, location, subPlayerDetails]);

  const handleLoadMore = () => {
    if (page < Math.ceil(totalRecords / CountInt.count15)) {
      _handleSearchPickleBallPlayers(
        {
          currentPage: page + CountInt.count1,
          searchQuery: searchText,
          params: {
            lat: location?.latitude,
            long: location?.longitude,
          },
        },
        false,
        true,
      );
    }
  };

  const onChangeText = (text: string) => {
    const q = sanitizeText(text);
    setSearchText(q);
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const renderFriends = ({ item }: { item: FriendsDataPropType }) => {
    let profileUrl = item?.profile_image
      ? {
          uri: item?.profile_image,
        }
      : CHAT_USER_DEFAULT_PIC;
    const playersAdded = addedPlayers?.includes(item?.uuid);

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
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
          />
          {item?.phone && (
            <Text
              content={item?.phone}
              lineHeight={Spacing.large2}
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontSmall4}
            />
          )}
          <Text
            content={getUserAddress(item)}
            style={playerSearchModalStyles.cityDetail}
          />
          <View style={playerSearchModalStyles.rattingView}>
            <Text
              content={`D: ${fixUserDuprRating(item?.rating_doubles)}`}
              style={playerSearchModalStyles.rattingText}
            />
            <Text
              content={`S: ${fixUserDuprRating(item?.rating_singles)}`}
              style={playerSearchModalStyles.rattingText}
            />
            <Text
              content={`SS: ${fixUserDuprRating(item?.rating_skinny_singles)}`}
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
    if (subPlayerDetails) {
      setFilteredList([]);
    }
  };

  let subPlayerName = subPlayerDetails?.name?.split(' ') ?? '';
  const itemSeparatorComponent = () => (
    <View style={playerSearchModalStyles.itemSeparatorStyle} />
  );

  return (
    <ModalView
      transparent={false}
      animationType={ANIMATION_TYPE.FADE}
      style={playerSearchModalStyles.safeAreaStyles}
      visible={isVisible}>
      {loading && (
        <View style={playerSearchModalStyles.absoluteView}>
          <ActivityIndicator
            size={LoaderSize.Large}
            color={theme.colors.primary}
          />
        </View>
      )}
      <Header
        goBack={handleBack}
        title={t('Buttons.BACK')}
        titleStyle={playerSearchModalStyles.headerTitle}
        containerStyle={playerSearchModalStyles.headerContainer}
      />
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
            isSelected
          />
        )}
        <View style={playerSearchModalStyles.searchContainer}>
          <View style={playerSearchModalStyles.inputContainer}>
            <TextInput
              allowFontScaling={false}
              onChangeText={onChangeText}
              value={searchText}
              placeholder={`${t('Labels.addCourt.search')}`}
              placeholderTextColor={Color.aquaMarine1}
              style={playerSearchModalStyles.searchInput}
              autoFocus={true}
            />
          </View>
          <TouchableOpacity
            disabled={searchText?.length === Length.length0}
            onPress={() => {
              setSearchText('');
              if (subPlayerDetails) {
                setFilteredList([]);
              }
            }}>
            {searchText?.length > Length.length0 ? (
              <CrossIcon height={Dimension.xSmall1} width={Dimension.xSmall1} />
            ) : (
              <Search />
            )}
          </TouchableOpacity>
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
            onEndReachedThreshold={PointValue.point9}
            onEndReached={() => {
              if (
                (subPlayerDetails && searchText?.length > Length.length0) ||
                (!subPlayerDetails && filteredList)
              ) {
                handleLoadMore();
              }
            }}
            onMomentumScrollBegin={resetMomentumFlag}
            ListFooterComponent={() =>
              isLoadingMore ? <PaginationFooter /> : null
            }
            ItemSeparatorComponent={itemSeparatorComponent}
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
