import { CrossIcon } from '@assets/images';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import TouchableOpacity from '@components/Touchable';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Opacity,
  PointValue,
  Timeout,
  Width,
} from '@constants/common';
import { createAndPlayStyles } from '@screens/BracketBuilder/styles';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import EmptyListComponent from '../components/EmptyComponent';
import { InviteProps } from '../types';
import RenderGroups from './renderGroups';
import RenderPlayers from './renderPlayers';
import { createStyles } from './style';
import { getGetGroupsList } from './hooks/getGetGroupsList';
import { createStyles as createEventStyles } from '@screens/EventsTourney/styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, { useAnimatedStyle } from 'react-native-reanimated';
import { EditOutlined } from '@assets/images/editOutlined';
import { DeleteOutlined } from '@assets/images/deleteOurlined';
import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { resetDeleteData } from './reducers/groupsListSlice';
import CommonAlertModal from '@components/CommonAlertModal';
import { useGroupMembersList } from './hooks/useGroupMembersList';
import { navigate } from '@utils/navUtils';
import { GROUP_FRIENDS, MY_GROUPS } from '@constants/screens';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { Swipeable } from 'react-native-gesture-handler';

const PAGE_LIMIT = CountInt.count10;
export const ManageGroupList: React.FC<InviteProps> = ({ tierId, gameId }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [deleteVisible, setDeleteVisible] = useState<boolean>(false);
  const [showGroupMembers, setShowGroupMembers] = useState<boolean>(false);
  const [groupDataToDelete, setGroupDataToDelete] = useState<any>(null);
  const dispatch = useDispatch();
  const { setGroupInfo } = useCreateNewGroup();
  const {
    groupList,
    page,
    onEndReached,
    loading,
    loadGroups,
    deleteGroupAction,
    deleteGroupData,
  } = getGetGroupsList();

  const EventTourneyStyles = createEventStyles(theme);
  const {
    members,
    loading: membersLoading,
    fetchGroupMembers,
  } = useGroupMembersList();

  useEffect(() => {
    if (deleteGroupData?.success) {
      loadGroups({
        page: CountInt.count1,
        limit: PAGE_LIMIT,
        id: tierId,
        gameId: gameId,
      });
      dispatch(resetDeleteData());
    }
  }, [deleteGroupData?.success]);

  const handlePlayersClick = async (item: GroupProps) => {
    setShowGroupMembers(true);
    await fetchGroupMembers(item.id);
  };

  const swipeableRefs = useRef<Array<Swipeable | null>>([]);
  const openedRow = useRef<number | null>(null);

  const handleEditGroup = (item: GroupProps) => {
    setGroupInfo(item);
    navigate(MY_GROUPS, { screen: GROUP_FRIENDS });
    if (swipeableRefs.current[item.id]) {
      swipeableRefs.current[item.id].reset();
    }
  };

  const handleDeleteGroup = (item: GroupProps) => {
    if (swipeableRefs.current[item.id]) {
      swipeableRefs.current[item.id].reset();
    }
    setGroupDataToDelete({
      groupId: item.id,
      tierId: tierId,
      gameId: gameId,
    });
    setDeleteVisible(true);
  };

  const deleteGroup = () => {
    deleteGroupAction(groupDataToDelete);
    setDeleteVisible(false);
  };

  const RightAction = (_prog: any, drag: any, item: GroupProps) => {
    const styleAnimation = useAnimatedStyle(() => ({
      transform: [{ translateX: drag.value + 160 }],
    }));
    return (
      <Reanimated.View style={[styleAnimation, styles.animatedContainer]}>
        <TouchableOpacity
          onPress={() => handleEditGroup(item)}
          style={styles.editContainer}>
          <EditOutlined
            width={Width.width24}
            height={Height.height24}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDeleteGroup(item)}
          style={styles.deleteContainer}>
          <DeleteOutlined
            width={Width.width24}
            height={Height.height24}
            pathFill={Color.swipeRed}
          />
        </TouchableOpacity>
      </Reanimated.View>
    );
  };

  const openRightSwipe = (index: number) => {
    // close previous row if it exists and is not the same
    if (openedRow.current !== null && openedRow.current !== index) {
      swipeableRefs.current[openedRow.current]?.close();
    }

    const ref = swipeableRefs.current[index];
    if (ref) {
      ref.openRight();
      setTimeout(() => {
        ref.openRight();
      }, Timeout.timeout100);
      openedRow.current = index; // track the currently opened row
    }
  };

  return (
    <View>
      <CommonAlertModal
        isSheetVisible={deleteVisible}
        setSheetVisible={setDeleteVisible}
        content={'Labels.newGroup.groupDelete'}
        filledButtonTitle={'Buttons.DELETE'}
        onPressFilledButton={deleteGroup}
        onPressTransparentButton={() => setDeleteVisible(false)}
        showBlurBackground
      />

      <FlatList
        data={groupList}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={({ item, index }) => (
          <ReanimatedSwipeable
            ref={ref => {
              swipeableRefs.current[index] = ref as Swipeable;
            }}
            key={item.id}
            friction={CountInt?.count2}
            enableTrackpadTwoFingerGesture
            rightThreshold={Height.height40}
            renderRightActions={(_prog: any, drag: any) =>
              RightAction(_prog, drag, item)
            }
            onSwipeableOpenStartDrag={() => {
              if (openedRow.current !== null && openedRow.current !== index) {
                swipeableRefs.current[openedRow.current]?.close();
              }
              openedRow.current = index;
            }}
            onSwipeableCloseStartDrag={() => {
              if (openedRow.current === index) {
                openedRow.current = null;
              }
            }}>
            <RenderGroups
              item={item}
              handlePlayersClick={handlePlayersClick}
              handleThreeDotPress={() => openRightSwipe(index)}
            />
          </ReanimatedSwipeable>
        )}
        contentContainerStyle={styles.marginTop16}
        ListEmptyComponent={
          loading ? (
            <View
              style={[
                EventTourneyStyles.container,
                EventTourneyStyles.loaderContainer,
              ]}>
              <ActivityIndicatorComponent
                visible
                withModal={false}
                style={EventTourneyStyles.loaderStyle}
                color={theme.colors.loaderColor}
              />
            </View>
          ) : (
            <EmptyListComponent text={'Labels.brackets.noGroupToShowYet'} />
          )
        }
        onEndReachedThreshold={PointValue.point2}
        onEndReached={() =>
          !loading && !onEndReached && groupList?.length > CountInt.count0
            ? loadGroups({
                page: page,
                limit: PAGE_LIMIT,
                id: tierId,
                gameId: gameId,
              })
            : null
        }
      />
      <CustomBottomSheet
        containerStyle={createAndPlayStyles.locationBottomSheet}
        onClose={() => setShowGroupMembers(false)}
        visible={showGroupMembers}>
        <View style={styles.listHeaderContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            content={
              !membersLoading
                ? `${members?.group_name} (${members?.members?.length})`
                : ''
            }
            fontWeight={FontWeight.semiBold}
            style={styles.width90}
          />
          <TouchableOpacity
            style={styles.popupHeaderCrossIcon}
            activeOpacity={Opacity.opacity7}
            onPress={() => setShowGroupMembers(false)}>
            <CrossIcon />
          </TouchableOpacity>
        </View>
        <View style={styles.flexFull}>
          {membersLoading ? (
            <ActivityIndicatorComponent
              visible
              withModal={false}
              style={styles.groupMembersLoaderContainer}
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
    </View>
  );
};

export default ManageGroupList;
