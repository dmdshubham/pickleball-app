import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Status } from '@enums/ENUM';
import { useIsFocused } from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import useGetMyGroups from '@redux/hooks/useGetMyGroups';
import { resetPickupGameInviteData } from '@redux/reducers/inviteToGameSlice';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useEffect, useState } from 'react';
import { FlatList, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import EmptyListComponent from '../components/EmptyComponent';
import GroupList from '../components/Groups';
import { GroupsState, InviteProps } from '../types';
import Button from '@components/Button';
import {
  Alignment,
  ButtonRole,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  FontWeight,
  Length,
  Opacity,
  Percentages,
  Spacing,
  TimeInSeconds,
  ToastEnumType,
} from '@constants/common';
import { Buttons } from '@constants/labels';
import { createPlayerSearchModalStyles } from '@screens/BracketBuilder/styles';
import { areArraysEqual, rf, rh } from '@utils/commonUtils';
import InviteSearchBar from '../components/InviteSearchBar';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { t } from 'i18next';
import { inviteMembers } from '../reducers/inviteMembersSlice';
import { ShowGlobalToast } from '@utils/toastProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import { createStyles as mainStyles } from '../style';
import { navigate } from '@utils/navUtils';
import { GAME_DETAILS } from '@constants/screens';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { useGroupMembersList } from '../ManageInvites/hooks/useGroupMembersList';
import { CrossIcon } from '@assets/images';
import RenderPlayers from '../ManageInvites/renderPlayers';

const InviteGroups: React.FC<InviteProps> = ({
  gameId,
  gameDayId,
  tierId,
  data,
  playerIdLoading,
  isChanged,
  setIsChanged,
  handleContinue,
  handleSkip,
}) => {
  const dispatch = useDispatch();
  const [groupData, setGroupData] = useState<GroupsState>({ groups: [] });
  const { pickupGameInviteGroups, pickupGameInviteData } = useGameInvite();
  const [invitedGroupData, setInvitedGroupData] = useState({});
  const isFocused = useIsFocused();
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [isDisabled, setIsDisabled] = useState(true);
  const [showGroupMembers, setShowGroupMembers] = useState<boolean>(false);

  const { myGroupsList, loading, getMyGroupsList } = useGetMyGroups();
  const { theme } = useTheme();
  const playerSearchModalStyles = createPlayerSearchModalStyles(theme);
  const [searchText, setSearchText] = useState<string>('');
  const outerStyle = mainStyles(theme);

  useEffect(() => {
    getMyGroupsList();
  }, []);
  const {
    members,
    loading: membersLoading,
    fetchGroupMembers,
  } = useGroupMembersList();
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

  const saveInviteGroups = () => {
    if (isChanged) {
      const params = {
        tierId,
        member_ids: Array.isArray(data?.member_ids) ? [...data.member_ids] : [],
        group_ids: Array.isArray(data?.group_ids)
          ? [...new Set([...selectedGroups])]
          : [...selectedGroups],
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
    if (data?.group_ids) {
      setSelectedGroups(data?.group_ids);
    }
  }, [data]);
  useEffect(() => {
    if (pickupGameInviteData === Status.SUCCESS && isFocused) {
      invitedGroupData;
      updateInvitationStatus(invitedGroupData);
    }
    return () => {
      dispatch(resetPickupGameInviteData());
    };
  }, [pickupGameInviteData, isFocused]);

  useEffect(() => {
    if (areArraysEqual(data?.group_ids, selectedGroups)) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [data?.group_ids, selectedGroups]);

  const handleCheckBoxToggle = (groupId: string) => {
    setIsChanged(true);
    setSelectedGroups(
      prev =>
        prev.includes(groupId)
          ? prev.filter(id => id !== groupId) // deselect if already selected
          : [...prev, groupId], // select if not selected
    );
  };
  const onChangeText = (text: string) => {
    const q = sanitizeText(text);
    setSearchText(q);
  };
  const handlePlayersClick = async (id: string) => {
    setShowGroupMembers(true);
    await fetchGroupMembers(id);
  };

  const renderGroups = ({ item }: { item: GroupProps; index: number }) => {
    const isChecked = selectedGroups.includes(item.id);
    return (
      <GroupList
        groupImage={item.group_image}
        groupName={item.group_name}
        playerCount={item?.member_images?.length || 0}
        checked={isChecked}
        disabled={false}
        onToggle={() => handleCheckBoxToggle(item.id)}
        handlePlayersClick={() => handlePlayersClick(item?.id)}
      />
    );
  };
  const filteredGroups = React.useMemo(() => {
    if (!searchText) {
      return groupData;
    }
    return groupData.filter(item =>
      item?.group_name?.toLowerCase().includes(searchText.toLowerCase()),
    );
  }, [groupData, searchText]);

  return (
    <CommonSafeAreaView>
      <InviteSearchBar
        searchText={searchText}
        onChangeText={onChangeText}
        onClearSearch={() => setSearchText('')}
      />
      <View style={[playerSearchModalStyles.friendsContainer]}>
        {(loading || playerIdLoading) && isFocused ? (
          <ActivityIndicatorComponent
            visible={(loading || playerIdLoading) && isFocused}
          />
        ) : null}

        <FlatList
          data={filteredGroups}
          extraData={rerenderFlag}
          keyExtractor={(_, index) => index.toString()}
          scrollEnabled={true}
          renderItem={renderGroups}
          contentContainerStyle={playerSearchModalStyles.playerList}
          ListEmptyComponent={
            !loading &&
            filteredGroups?.length === 0 && (
              <EmptyListComponent text={'Labels.brackets.noGroupToShowYet'} />
            )
          }
          ItemSeparatorComponent={() => (
            <View style={playerSearchModalStyles.separator} />
          )}
        />
        <View style={playerSearchModalStyles.continueButtonWrapper}>
          <Button
            width={Percentages.percent98}
            style={[
              { height: rh(Spacing.large2), alignSelf: Alignment.center },
            ]}
            title={isDisabled ? Buttons.CONTINUE : Buttons.SAVE}
            role={ButtonRole.primary}
            onPress={() => {
              isDisabled ? handleContinue() : saveInviteGroups();
            }}
            titleStyle={{ color: Color.white }}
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
      </View>
      <CustomBottomSheet
        containerStyle={outerStyle.locationBottomSheet}
        onClose={() => setShowGroupMembers(false)}
        visible={showGroupMembers}>
        <View style={outerStyle.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            content={
              !membersLoading
                ? `${members?.group_name} (${members?.members?.length})`
                : ''
            }
            fontWeight={FontWeight.semiBold}
            style={outerStyle.width90}
          />
          <TouchableOpacity
            style={outerStyle.popupHeaderCrossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowGroupMembers(false)}>
            <CrossIcon />
          </TouchableOpacity>
        </View>
        <View style={outerStyle.flexFull}>
          {membersLoading ? (
            <ActivityIndicatorComponent
              visible
              withModal={false}
              style={outerStyle.groupMembersLoaderContainer}
            />
          ) : (
            <FlatList
              data={members?.members}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => <RenderPlayers item={item} />}
              ListEmptyComponent={
                !membersLoading ? (
                  <EmptyListComponent
                    text={t('Labels.brackets.noPlayersFound')}
                  />
                ) : null
              }
            />
          )}
        </View>
      </CustomBottomSheet>
    </CommonSafeAreaView>
  );
};

export default InviteGroups;
