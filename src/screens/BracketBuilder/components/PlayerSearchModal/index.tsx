import {
  Image,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  ArrowLeft,
  CHAT_USER_DEFAULT_PIC,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ModalView from '@components/ModalView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Opacity,
  Timeout,
} from '@constants/common';
import { ANIMATION_TYPE } from '@constants/enum';
import useGetUserFollowingList from '@redux/hooks/useGetUserFollowingList';
import { playerSearchModalStyles } from '@screens/BracketBuilder/styles';
import {
  FriendsDataPropType,
  PlayerSearchModalProps,
} from '@screens/BracketBuilder/types';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import globalStyles from '@styles/globalStyles';
import { formatNumber, rf } from '@utils/commonUtils';
import { t } from 'i18next';
import { Fragment, useEffect, useState } from 'react';
import PlayerStatusBadge from '../PlayerStatusBadge';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { FlatList } from 'react-native-gesture-handler';

const PlayerSearchModal = ({
  data,
  onPressNext,
  onPressUser,
  onPressArrowLeft,
  isVisible,
  selectedUser,
  isMultiSelect = true,
  subPlayerDetails,
  onPressBlankSubstitution,
}: PlayerSearchModalProps) => {
  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);

  const { userData } = useGetUserDetails();

  const { followingData, loading, error, getUserFollowingList } =
    useGetUserFollowingList();

  useEffect(() => {
    setFilteredList(followingData);
  }, [followingData]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, Timeout.timeout200);

    return () => {
      clearTimeout(handler);
    };
  }, [searchText]);

  //TODO: GETTING CRASH IN RECORD A GAME SCREEN BECAUSE OF THIS API CALL SO COMMENTED THIS AS OF NOW JAY AND SHUBHAM WILL CHANGE THE API
  // useEffect(() => {
  //   if (debouncedSearchText) {
  //     getUserFollowingList(userData?.uuid, debouncedSearchText);
  //   } else {
  //     getUserFollowingList(userData?.uuid);
  //   }
  // }, [debouncedSearchText]);

  const onChangeText = (text: string) => {
    const q = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    setSearchText(q);
  };

  const renderFriends = ({ item }: { item: FriendsDataPropType }) => {
    let profileUrl = item?.profile_image
      ? {
          uri: item?.profile_image,
        }
      : CHAT_USER_DEFAULT_PIC;
    return (
      <TouchableOpacity
        onPress={() => onPressUser && onPressUser(item)}
        style={playerSearchModalStyles.userItemContainer}>
        <Image source={profileUrl} style={playerSearchModalStyles.avatar} />
        <View style={playerSearchModalStyles.userInfoContainer}>
          <Text
            content={item?.first_name + ' ' + item?.last_name}
            style={playerSearchModalStyles.username}
          />
          {/* TODO US UT will be the city country from api */}
          <Text
            content={'US UT, ' + formatNumber(item.phone)}
            style={playerSearchModalStyles.cityDetail}
          />
        </View>
        {isMultiSelect && (
          <Fragment>
            {selectedUser?.some(friend => friend?.uuid === item?.uuid) ? (
              <RadioSelected />
            ) : (
              <RadioUnseleted />
            )}
          </Fragment>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <ModalView
      transparent={false}
      animationType={ANIMATION_TYPE.FADE}
      visible={isVisible}>
      <CommonSafeAreaView style={playerSearchModalStyles.safeAreaStyles}>
        {loading ? <ActivityIndicatorComponent visible={loading} /> : null}
        {subPlayerDetails && (
          <PlayerStatusBadge
            profileUrl={subPlayerDetails.profile_image}
            disabledTextButton={false}
            subTitle={subPlayerDetails.last_name}
            title={subPlayerDetails?.first_name}
            onPress={onPressArrowLeft}
            buttonTitle="Buttons.CANCEL"
          />
        )}
        <View style={playerSearchModalStyles.searchContainer}>
          <TouchableOpacity onPress={onPressArrowLeft}>
            <ArrowLeft style={globalStyles.marginRight12} />
          </TouchableOpacity>
          <View style={playerSearchModalStyles.inputContainer}>
            <TextInput
              onChangeText={onChangeText}
              value={searchText}
              placeholder={`${t('Labels.brackets.searchName')}`}
              placeholderTextColor={Color.aquaMarine1}
              style={playerSearchModalStyles.searchInput}
              autoFocus={true}
            />
          </View>
        </View>
        <View style={playerSearchModalStyles.friendsContainer}>
          {subPlayerDetails ? (
            <TouchableOpacity
              activeOpacity={Opacity.opacity7}
              onPress={onPressBlankSubstitution}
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
            scrollEnabled={true}
            renderItem={renderFriends}
            contentContainerStyle={{ marginBottom: 10 }}
            ListEmptyComponent={
              <View style={playerSearchModalStyles.emptyListContainer}>
                <Text
                  content={`${t('Labels.brackets.emptyFriendText')}`}
                  style={playerSearchModalStyles.emptyListText}
                />
              </View>
            }
          />
          {isMultiSelect && (
            <Button
              onPress={() => {
                if (onPressNext) {
                  onPressNext();
                }
              }}
              role={ButtonRole.secondary}
              title={'Buttons.NEXT'}
            />
          )}
        </View>
      </CommonSafeAreaView>
    </ModalView>
  );
};
export default PlayerSearchModal;
