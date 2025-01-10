import {
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import Button from '@components/Button';
import {
  ButtonRole,
  Color,
  FontSizes,
  FontWeight,
  Opacity,
} from '@constants/common';
import { playerSearchModalStyles } from '@screens/BracketBuilder/styles';
import {
  FriendsDataPropType,
  PlayerSearchModalProps,
} from '@screens/BracketBuilder/types';
import Text from '@components/Text';
import {
  ArrowLeft,
  CHAT_USER_DEFAULT_PIC,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import { formatNumber, rf } from '@utils/commonUtils';
import { Fragment, useState } from 'react';
import globalStyles from '@styles/globalStyles';
import { t } from 'i18next';
import ModalView from '@components/ModalView';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { ANIMATION_TYPE } from '@constants/enum';
import PlayerStatusBadge from '../PlayerStatusBadge';

const PlayerSearchModal = ({
  data,
  onPressNext,
  onPressUser,
  onPressArrowLeft,
  isVisible,
  selectedUser,
  isMultiSelect = true,
  subPlayerDetails,
}: PlayerSearchModalProps) => {
  const [searchText, setSearchText] = useState<string>('');
  const [filteredList, setFilteredList] = useState<FriendsDataPropType[]>([]);

  const handleSearch = (query: string) => {
    if (!query) {
      setFilteredList([]); // Reset the list when search text is cleared
      return;
    }
    const filtered = data?.filter(({ first_name, last_name }) => {
      const fullName = `${first_name} ${last_name}`.toLowerCase();
      return (
        first_name.toLowerCase().includes(query.toLowerCase()) ||
        last_name.toLowerCase().includes(query.toLowerCase()) ||
        fullName.includes(query.toLowerCase())
      );
    });
    setFilteredList(filtered);
  };
  const onChangeText = (text: string) => {
    const q = text.replace(/[.*+?^!-@~_${}()|[\]\\]/g, '');
    setSearchText(q);
    handleSearch(q?.trim());
  };
  const renderFriends = ({ item }: { item: FriendsDataPropType }) => {
    let profileUrl = item?.profile_image
      ? {
          url: item?.profile_image,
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
        {subPlayerDetails && (
          <PlayerStatusBadge
            profileUrl={subPlayerDetails.profile_image}
            disabled={false}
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
              placeholder={`${t('Labels.contacts.searchPlayers')}`}
              placeholderTextColor={Color.aquaMarine1}
              style={{
                fontSize: FontSizes.fontMedium3,
                color: Color.white,
                fontWeight: FontWeight.medium,
              }}
              autoFocus={true}
            />
          </View>
        </View>
        <View style={playerSearchModalStyles.friendsContainer}>
          <FlatList
            data={filteredList}
            extraData={filteredList}
            keyExtractor={(_, index) => index?.toString()}
            scrollEnabled={true}
            renderItem={renderFriends}
            contentContainerStyle={{ marginBottom: 10 }}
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
