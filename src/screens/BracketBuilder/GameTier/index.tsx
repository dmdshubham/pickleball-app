import { ScrollView, TouchableOpacity, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack, navigate, push, replace } from '@utils/navUtils';
import Text from '@components/Text';
import {
  Alignment,
  ButtonRole,
  CountInt,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import TierInviteCard from '../components/TierInviteCard';
import Button from '@components/Button';
import * as screens from '@constants/screens';
import { t } from 'i18next';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getTierList } from './reducers/getTierListSlice';
import { RootState } from '@redux/store';
import { FlatList } from 'react-native-gesture-handler';
import { convertSeconds } from '@utils/commonUtils';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { intiveTier1 } from './reducers/intiveTierSlice';
import { getGetInvitedList } from '../Invite/ManageInvites/hooks/getGetInvitedList';
import globalStyles from '@styles/globalStyles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const GameTier = ({ route }) => {
  const { theme } = useTheme();
  const [filteredList, setFilteredList] = useState<null | Object>();
  const styles = createStyles(theme);
  const dispatch = useDispatch();
  const { tierListSliceData, loading } = useSelector(
    (state: RootState) => state?.reducer?.tierListSliceSlice,
  );
  const isFocused = useIsFocused();
  const navigation = useNavigation();

  const { pickupGameData, getPickupGameData } = useGetPickupGameDetails();
  useEffect(() => {
    getPickupGameData(route?.params?.gameId);
    return () => {
      dispatch(intiveTier1(route?.params?.gameId));
    };
  }, [isFocused]);

  useEffect(() => {
    const params = { gameId: route?.params?.gameId };
    dispatch(getTierList(params));
  }, [isFocused]);

  const handleManageInvites = (
    tierNumber: string,
    numOfMembers,
    numOfGroups,
  ) => {
    navigate(screens.BRACKET_INVITE_PLAYERS, {
      initialTab:
        numOfMembers || numOfGroups ? CountInt.count1 : CountInt.count2,
      heading: t('Labels.brackets.tierNumber', {
        tierNumber: tierNumber,
      }),
      isPrivet: true,
      tierId: tierNumber,
      gameId: route?.params?.gameId,
      routeFrom: 'gameTier',
      fromCreateGame: route?.params?.isShowSuccessScreen,
      noEditOnBack: route?.params?.iMDone,
    });
  };
  const handleInviteTime = (item: string) => {
    push(screens.GAME_TIER_EDIT, {
      heading: t('Labels.brackets.tierNumber', {
        tierNumber: item?.tier_id,
      }),
      name: route?.params?.name || '',
      selectedTime: item?.invitation_window,
      gameId: route?.params?.gameId,
    });
  };

  const handleContinue = () => {
    dispatch(intiveTier1(route?.params?.gameId));
    if (route?.params?.isShowSuccessScreen) {
      navigation.setParams({ isShowSuccessScreen: false });
      push(screens.INVITE_SUCCESS, {
        gameId: route?.params?.gameId,
        gameDayId: pickupGameData?.upcoming_game_days?.[0]?.uuid
          ? pickupGameData?.upcoming_game_days?.[0]?.uuid
          : pickupGameData?.past_game_days?.[0]?.uuid,
        categoryId: pickupGameData?.pickup_game?.category_id,
        organizer: true,
      });
    } else {
      navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
        screen: screens.GAME_DETAILS,
        params: {
          gameId: route?.params?.gameId,
          isOrganizer: true,
          gameDayId: pickupGameData?.upcoming_game_days?.[0]?.uuid,
          categoryId: pickupGameData?.pickup_game?.category_id,
        },
      });
    }
  };
  useEffect(() => {
    if (tierListSliceData) {
      const filteredData = Object.fromEntries(
        Object.entries(tierListSliceData).filter(
          ([_, item]) => item.num_of_groups > 0 || item.num_of_members > 0,
        ),
      );
      setFilteredList(Object.values(filteredData));
    }
  }, [tierListSliceData]);
  const handleAddTier = () => {
    const allTiers = Object.values(tierListSliceData);
    const existingTierIds = filteredList.map(item => item.tier_id);

    const nextTier = allTiers.find(
      item => !existingTierIds.includes(item.tier_id),
    );

    if (nextTier) {
      const updatedList = [...filteredList, nextTier];
      setFilteredList(updatedList);
    }
  };
  return (
    <CommonSafeAreaView>
      {/* TODO:  SOME TEXT AND VALUES ARE STATIC AS OF NOW BECAUSE API IS NOT PREPARED WILL CHANGE ONCE WE HAVE THE RESPONSE FROM API*/}
      <Header
        title="Buttons.BACK"
        goBack={() => {
          navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
            screen: screens.GAME_DETAILS,
            params: {
              gameId: route?.params?.gameId,
              isOrganizer: true,
              gameDayId: pickupGameData?.upcoming_game_days?.[0]?.uuid,
              categoryId: pickupGameData?.pickup_game?.category_id,
            },
          });
        }}
      />
      <ActivityIndicatorComponent visible={loading} />
      <ScrollView>
        <View style={styles.parentContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            content={route?.params?.name ?? ''}
            style={styles.eventNametext}
          />
          <View style={styles.sendInviteCard}>
            <Text
              content={'Labels.gameScreen.sendTimedInvites'}
              lineHeight={Spacing.large3}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
            />
            <Text
              content={'Labels.gameScreen.sendTimedInvitesMsg'}
              lineHeight={Spacing.large2}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              style={styles.descriptionInviteCard}
            />
          </View>
          <FlatList
            data={filteredList ? filteredList : []}
            style={globalStyles.paddingBottom64}
            renderItem={({ item }) => {
              const parts = [];
              if (item?.num_of_groups > CountInt.count0) {
                parts.push(
                  `${item?.num_of_groups} ${t('Labels.gameScreen.privateGroups')}`,
                );
              }
              if (item?.num_of_members > CountInt.count0) {
                parts.push(
                  `${item?.num_of_members} ${t('Labels.gameScreen.players')}`,
                );
              }
              const numOfGroupsAndMembers = parts.join(' | ');
              if (item?.tier_id === CountInt.count1) {
                return (
                  <TierInviteCard
                    tierNumber={item?.tier_id}
                    onPressManageInvites={() =>
                      handleManageInvites(
                        item?.tier_id,
                        item?.num_of_members,
                        item?.num_of_groups,
                      )
                    }
                    onPressInviteTime={() => handleInviteTime(item?.tier_id)}
                    isMultipleButtons={false}
                    numOfGroupsAndMembers={numOfGroupsAndMembers}
                    withIcon={false}
                    timeToStart={
                      item?.tier_id === filteredList?.length
                        ? 'Labels.gameScreen.editThisList'
                        : ''
                    }
                  />
                );
              } else {
                return (
                  <TierInviteCard
                    tierNumber={item?.tier_id}
                    onPressManageInvites={() =>
                      handleManageInvites(
                        item?.tier_id,
                        item?.num_of_members,
                        item?.num_of_groups,
                      )
                    }
                    onPressInviteTime={() => handleInviteTime(item)}
                    timeToStart={
                      item?.num_of_groups > 0 || item?.num_of_members > 0
                        ? `${convertSeconds(item?.invitation_window)} ${t('Labels.gameScreen.priorToStart')}`
                        : 'Labels.gameScreen.editThisList'
                    }
                    isShowInviteTimeButton={
                      item?.num_of_groups > 0 || item?.num_of_members > 0
                    }
                    numOfGroupsAndMembers={numOfGroupsAndMembers}
                    isMultipleButtons={
                      item?.num_of_groups > CountInt.count0 ||
                      item?.num_of_members > CountInt.count0
                    }
                  />
                );
              }
            }}
            ListFooterComponent={() => {
              if (filteredList && filteredList.length < 4) {
                return (
                  <Button
                    title="Labels.brackets.addTier"
                    role={ButtonRole.primary}
                    style={globalStyles.marginTop16}
                    titleStyle={{
                      fontSize: FontSizes.fontMedium1,
                      fontFamily: Fonts.workSansMedium,
                      color: theme.colors.textInActive,
                    }}
                    onPress={handleAddTier}
                  />
                );
              }
            }}
          />
        </View>
      </ScrollView>
      <View style={styles.bottomButtonsWrapper}>
        <Button
          activeOpacity={Opacity.opacity7}
          width={Percentages.hundred}
          onPress={() => handleContinue()}
          role={ButtonRole.primary}
          title="Buttons.CONTINUE"
          titleStyle={styles.buttonText}
        />
        <TouchableOpacity
          onPress={() => handleContinue()}
          style={[globalStyles.marginTop8, { alignSelf: Alignment.center }]}>
          <Text content={'Labels.contacts.skip'} style={styles.skipButton} />
        </TouchableOpacity>
      </View>
    </CommonSafeAreaView>
  );
};

export default GameTier;
