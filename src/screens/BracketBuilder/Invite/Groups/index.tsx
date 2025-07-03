import ActivityIndicatorComponent from '@components/ActivityIndicator';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import Text from '@components/Text';
import {
  Color,
  Fonts,
  FontSizes,
  FontWeight,
  Percentages,
} from '@constants/common';
import { Status } from '@enums/ENUM';
import { useIsFocused } from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { resetPickupGameInviteData } from '@redux/reducers/inviteToGameSlice';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { GroupProps } from '@screens/GameInvite/types';
import React, { useEffect, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { GroupsState } from '../types';
import { styles } from './style';
import { rf } from '@utils/commonUtils';
import useGetMyGroups from '@redux/hooks/useGetMyGroups';
import { useTheme } from '@styles/theme/ThemeProvider';

const InviteGroups = ({
  route,
}: {
  route: { params: { userId: number; gameId: string; gameDayId: string } };
}) => {
  const { gameId, gameDayId } = route.params;

  const dispatch = useDispatch();
  const [groupData, setGroupData] = useState<GroupsState>({ groups: [] });
  const { pickupGameInviteGroups, pickupGameInviteData } = useGameInvite();
  const [invitedGroupData, setInvitedGroupData] = useState({});
  const isFocused = useIsFocused();
  const [rerenderFlag, setRerenderFlag] = useState(false);

  const { myGroupsList, loading, getMyGroupsList } = useGetMyGroups();
  const { theme } = useTheme();
  const playerSearchModalStyles = createPlayerSearchModalStyles(theme);

  useEffect(() => {
    getMyGroupsList();
  }, []);

  useEffect(() => {
    setGroupData(myGroupsList);
  }, [myGroupsList]);

  const handleSendInvite = item => {
    setInvitedGroupData(item);
    pickupGameInviteGroups({
      gameId,
      group_id: [item.id],
      gameDayId: gameDayId,
    });
  };

  const updateInvitationStatus = newData => {
    setGroupData(prevList =>
      prevList.map(item =>
        item.id === newData?.id ? { ...item, is_invited: true } : item,
      ),
    );
    setRerenderFlag(prev => !prev);
  };

  useEffect(() => {
    if (pickupGameInviteData === Status.SUCCESS && isFocused) {
      invitedGroupData;
      updateInvitationStatus(invitedGroupData);
    }
    return () => {
      dispatch(resetPickupGameInviteData());
    };
  }, [pickupGameInviteData, isFocused]);

  const renderGroups = ({ item }: { item: GroupProps; index: number }) => {
    return (
      <View style={styles.container}>
        <View style={styles.groupContainer}>
          <OverlappingProfileCircles images={[item.group_image]} />
          <Text
            content={item.group_name}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            style={styles.groupName}
            numberOfLines={1}
          />
          <Text
            content={'(' + item?.member_images?.length + ')'}
            fontSize={FontSizes.fontMedium1}
            fontFamily={Fonts.workSansMedium}
            style={styles.groupName}
          />
        </View>
        <View style={{ width: Percentages.percent25 }}>
          {!item?.is_invited ? (
            <TouchableOpacity
              style={playerSearchModalStyles.inviteContainer}
              onPress={() => handleSendInvite(item)}>
              <Text
                content="Invite"
                fontSize={FontSizes.fontMedium1}
                style={{ fontWeight: FontWeight.medium }}
                color={Color.black}></Text>
            </TouchableOpacity>
          ) : (
            <View style={playerSearchModalStyles.invitedContainer}>
              <Text
                content="Invited"
                fontSize={FontSizes.fontMedium1}
                style={{ fontWeight: FontWeight.medium }}
                color={Color.white}></Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  const gameEmptyList = () => {
    return (
      <View style={styles.listEmptyContainer}>
        <Text
          color={Color.lightWhite}
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontMedium1)}
          content="Labels.brackets.noGroupToShowYet"
          fontWeight={FontWeight.medium}
        />
      </View>
    );
  };
  return (
    <View style={styles.friendsContainer}>
      {loading && isFocused ? (
        <ActivityIndicatorComponent visible={loading && isFocused} />
      ) : null}
      <FlatList
        data={groupData}
        extraData={rerenderFlag}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={renderGroups}
        contentContainerStyle={styles.playerList}
        ListEmptyComponent={!loading ? gameEmptyList() : null}
      />
    </View>
  );
};

export default InviteGroups;
