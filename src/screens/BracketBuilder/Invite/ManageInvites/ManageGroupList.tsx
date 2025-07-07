import { ArrowRight, CHAT_USER_DEFAULT_PIC, CrossIcon } from '@assets/images';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import TouchableOpacity from '@components/Touchable';
import { Fonts, FontSizes, FontWeight, Opacity } from '@constants/common';
import { useIsFocused } from '@react-navigation/native';
import { createAndPlayStyles } from '@screens/BracketBuilder/styles';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { t } from 'i18next';
import React, { useState } from 'react';
import { FlatList, Image, Pressable, View } from 'react-native';
import { dummyManageInvites } from '../../../../data/DummyDataList';
import EmptyListComponent from '../components/EmptyComponent';
import PickleballUser from '../components/PickleballUser';
import { InviteProps } from '../types';
import { createStyles } from './style';

export const ManageGroupList: React.FC<InviteProps> = ({ groupData }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [showLocations, setShowLocations] = useState<boolean>(false);

  const handlePlayersClick = (item: GroupProps) => {
    setShowLocations(true);
  };

  const renderPlayers = ({ item }: { item: any }) => {
    const profileUrl = item?.profile_image
      ? {
          uri: item?.profile_image,
        }
      : CHAT_USER_DEFAULT_PIC;
    return (
      <View style={styles.groupUserContainer}>
        <PickleballUser
          profileUrl={profileUrl}
          name={`${item.first_name} ${item.last_name}`}
          phone={item.phone}
          city={item.city}
          ratingDoubles={item.rating_doubles?.toString()}
          ratingSingles={item.rating_singles?.toString()}
          ratingSkinnySingles={item.rating_skinny_singles?.toString()}
          checked={false}
          onToggle={() => {}}
          isManageInvites={false}
          isShowCheck={false}
          {...item}
        />
      </View>
    );
  };

  const renderGroups = ({ item }: { item: GroupProps; index: number }) => {
    const groupImage = item?.group_image
      ? {
          uri: item?.group_image,
        }
      : CHAT_USER_DEFAULT_PIC;

    return (
      <View style={styles.groupContainer}>
        <View style={styles.groupDescriptionContainer}>
          <View>
            <Image source={groupImage || undefined} style={styles.avatar} />
          </View>

          <View>
            <Text
              content={item.group_name}
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              style={styles.groupName}
              numberOfLines={1}
            />
            <Pressable
              onPress={() => {
                handlePlayersClick(item);
              }}
              style={styles.groupDescriptionContainer}>
              <Text
                content={`${item?.member_images?.length || 0} players`}
                fontSize={FontSizes.fontSmall4}
                fontFamily={Fonts.interRegular}
                style={styles.groupDescription}
              />
              <ArrowRight fill={theme.colors.primary} />
            </Pressable>
          </View>
        </View>
      </View>
    );
  };
  return (
    <View>
      <FlatList
        data={groupData}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={renderGroups}
        contentContainerStyle={{
          marginTop: 16,
        }}
        ListEmptyComponent={
          groupData?.length === 0 && (
            <EmptyListComponent text={'Labels.brackets.noGroupToShowYet'} />
          )
        }
      />
      <CustomBottomSheet
        containerStyle={createAndPlayStyles.locationBottomSheet}
        onClose={() => setShowLocations(false)}
        visible={showLocations}>
        <View style={styles.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            content={'Advanced Friends (12)'} // To will update it with api data
            fontWeight={FontWeight.semiBold}
          />
          <TouchableOpacity
            style={styles.popupHeaderCrossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowLocations(false)}>
            <CrossIcon />
          </TouchableOpacity>
        </View>
        <View>
          <FlatList
            data={dummyManageInvites.results.invited_players}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderPlayers}
            ListEmptyComponent={
              <EmptyListComponent text={t('Labels.brackets.noPlayersFound')} />
            }
          />
        </View>
      </CustomBottomSheet>
    </View>
  );
};

export default ManageGroupList;
