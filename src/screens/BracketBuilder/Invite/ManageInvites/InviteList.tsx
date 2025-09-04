import { CHAT_USER_DEFAULT_PIC, CrossIcon, Search } from '@assets/images';
import { DeleteOutlined } from '@assets/images/deleteOurlined';
import { EditOutlined } from '@assets/images/editOutlined';
import {
  Color,
  CountInt,
  Dimension,
  Height,
  Length,
  PointValue,
  Spacing,
  Timeout,
  Width,
} from '@constants/common';
import { t } from 'i18next';
import React, { useCallback, useEffect, useRef } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import {
  GestureHandlerRootView,
  TextInput,
} from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import EmptyListComponent from '../components/EmptyComponent';
import PickleballUser from '../components/PickleballUser';
import { InviteListProps } from './type';
import { navigate } from '@utils/navUtils';
import { GAME_PLAYER_EDIT } from '@constants/screens';
import { useDispatch } from 'react-redux';
import { deleteMember } from '../reducers/deleteMemberSlice';
import { getGetInvitedList } from './hooks/getGetInvitedList';
import { InvitedListItemProps, InvitedListUserProps } from './Types';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { createStyles } from '@screens/EventsTourney/styles';
import { fixUserDuprRating } from '@utils/commonUtils';
import PaginationFooter from '@components/PaginationFooter';
import { useFocusEffect } from '@react-navigation/native';

const PAGE_LIMIT = CountInt.count10;
const InviteList: React.FC<InviteListProps> = ({
  searchText,
  setSearchText,
  onChangeText,
  styles,
  swipeableRefs,
  theme,
  heading,
  tierId,
  gameId,
  openRowRef,
}) => {
  const { invitedList, page, onEndReached, loadInvited, isLoading } =
    getGetInvitedList();

  const EventTourneyStyles = createStyles(theme);
  const onEndReachedCalledDuringMomentum = useRef(false);

  const [filteredIvitedList, setFilteredInvitedList] =
    React.useState<InvitedListUserProps[]>(invitedList);

  useFocusEffect(
    useCallback(() => {
      setFilteredInvitedList(invitedList);
    }, [invitedList]),
  );
  useEffect(() => {
    if (searchText?.length > Length.length0) {
      const filteredData = invitedList.filter(item => {
        const fullName =
          `${item.user?.first_name} ${item.user?.last_name}`.toLowerCase();
        const email = item.user?.email?.toLowerCase() || '';
        const phone = item.user?.phone?.toLowerCase() || '';
        return (
          fullName.includes(searchText.toLowerCase()) ||
          email.includes(searchText.toLowerCase()) ||
          phone.includes(searchText.toLowerCase())
        );
      });
      setFilteredInvitedList(filteredData);
    } else {
      setFilteredInvitedList(invitedList);
    }
  }, [searchText]);

  const handleThreeDotPress = (index: number) => {
    swipeableRefs.current[index]?.openRight();
    // close previous row if it exists and is not the same
    if (openRowRef?.current !== null && openRowRef?.current !== index) {
      swipeableRefs.current[openRowRef?.current]?.close();
    }

    const ref = swipeableRefs.current[index];
    if (ref) {
      ref.openRight();
      setTimeout(() => {
        ref.openRight();
      }, Timeout.timeout100);
      openRowRef.current = index; // track the currently opened row
    }
  };

  const handleEditTier = (item: any) => {
    navigate(GAME_PLAYER_EDIT, {
      heading: heading,
      item: item,
    });
  };
  const dispatch = useDispatch();

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const handleDelete = memberId => {
    const params = {
      memberId: memberId,
      tierId: heading ? heading.match(/\d+/)?.[0] : tierId,
      gameId: gameId,
    };

    dispatch(deleteMember(params));
  };

  const RightAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>,
    item: InvitedListItemProps,
  ) => {
    const showEditIcon = item?.source;
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateX:
              drag.value +
              Width.width87 *
                (showEditIcon ? CountInt.count2 : CountInt.count1),
          },
        ],
      };
    });

    return (
      <Reanimated.View style={[styles.animatedContainer, styleAnimation]}>
        {showEditIcon ? (
          <TouchableOpacity
            onPress={() => handleEditTier(item)}
            style={styles.deleteContainer}>
            <EditOutlined
              width={Width.width24}
              height={Height.height24}
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity
          onPress={() => handleDelete(item?.uuid)}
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

  const renderInviteItem = ({
    item: { user, source },
    index,
  }: {
    item: InvitedListUserProps;
    index: number;
  }) => {
    let content = null;
    // if (item.type === MANAGE_INVITES_TABS.PICKLEBALL) {
    const profileUrl = user?.profile_picture_url
      ? {
          uri: user?.profile_picture_url,
        }
      : CHAT_USER_DEFAULT_PIC;
    content = (
      <View style={styles.userContainer}>
        <PickleballUser
          profileUrl={profileUrl}
          name={`${user?.first_name} ${user?.last_name}`}
          phone={user?.phone}
          source={source}
          email={user?.email}
          city={user?.city}
          ratingDoubles={fixUserDuprRating(user?.doubles_rating?.toString())}
          ratingSingles={fixUserDuprRating(user?.singles_rating?.toString())}
          ratingSkinnySingles={fixUserDuprRating(
            user?.skinny_singles_rating?.toString(),
          )}
          checked={false}
          onToggle={() => {}}
          isManageInvites={true}
          isShowCheck={false}
          handleThreeDotPress={() => handleThreeDotPress(index)}
          {...user}
        />
      </View>
    );
    // } else if (item.type === MANAGE_INVITES_TABS.PHONE) {
    //   content = (
    //     <View
    //       style={{ borderTopColor: theme.colors.border, borderTopWidth: 1 }}>
    //       <PhoneUser
    //         name={`${item.first_name} ${item.last_name}`}
    //         email={item.contact_email}
    //         phone={item.contact_phone}
    //         checked={false}
    //         onToggle={() => {}}
    //         isManageInvites={true}
    //         isShowCheck={false}
    //         handleThreeDotPress={() => handleThreeDotPress(item.uuid)}
    //         {...item}
    //       />
    //     </View>
    //   );
    // }
    return (
      <GestureHandlerRootView>
        <ReanimatedSwipeable
          ref={ref => {
            if (ref) {
              swipeableRefs.current[`${index}`] = ref;
            }
          }}
          friction={2}
          enableTrackpadTwoFingerGesture
          rightThreshold={40}
          renderRightActions={(_prog: any, drag: any) =>
            RightAction(_prog, drag, { ...user, source })
          }
          onSwipeableOpenStartDrag={() => {
            if (openRowRef?.current !== null && openRowRef?.current !== index) {
              swipeableRefs.current[openRowRef.current]?.close();
            }
            openRowRef.current = index;
          }}
          onSwipeableCloseStartDrag={() => {
            if (openRowRef.current === index) {
              openRowRef.current = null;
            }
          }}>
          {content}
        </ReanimatedSwipeable>
      </GestureHandlerRootView>
    );
  };

  return (
    <>
      <View style={styles.searchContainer}>
        <View style={styles.inputContainer}>
          <TextInput
            allowFontScaling={false}
            onChangeText={onChangeText}
            value={searchText}
            placeholder={`${t('Placeholders.SEARCH')}`}
            placeholderTextColor={Color.aquaMarine1}
            style={styles.searchInput}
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
      <FlatList
        data={filteredIvitedList}
        extraData={filteredIvitedList}
        contentContainerStyle={{ paddingBottom: Spacing.xLarge2 }}
        keyExtractor={item => `${item?.user?.uuid}`}
        renderItem={renderInviteItem}
        ListEmptyComponent={
          isLoading ? (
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
            <EmptyListComponent text={t('Labels.brackets.noPlayersFound')} />
          )
        }
        onMomentumScrollBegin={resetMomentumFlag}
        onEndReachedThreshold={PointValue.point2}
        onEndReached={() =>
          !isLoading && !onEndReached && invitedList?.length > CountInt.count0
            ? loadInvited({
                page: page,
                limit: PAGE_LIMIT,
                id: tierId,
                gameId: gameId,
              })
            : null
        }
        ListFooterComponent={() => (isLoading ? <PaginationFooter /> : null)}
      />
    </>
  );
};

export default InviteList;
