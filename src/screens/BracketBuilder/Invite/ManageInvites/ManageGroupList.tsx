import { CrossIcon } from '@assets/images';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import TouchableOpacity from '@components/Touchable';
import {
  CountInt,
  Fonts,
  FontSizes,
  FontWeight,
  Opacity,
  PointValue,
} from '@constants/common';
import { createAndPlayStyles } from '@screens/BracketBuilder/styles';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { FlatList, View } from 'react-native';
import { dummyManageInvites } from '../../../../data/DummyDataList';
import EmptyListComponent from '../components/EmptyComponent';
import { InviteProps } from '../types';
import RenderGroups from './renderGroups';
import RenderPlayers from './renderPlayers';
import { createStyles } from './style';
import { getGetGroupsList } from './hooks/getGetGroupsList';
import { useFocusEffect } from '@react-navigation/native';
import { createStyles as createEventStyles } from '@screens/EventsTourney/styles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';

const PAGE_LIMIT = CountInt.count10;
export const ManageGroupList: React.FC<InviteProps> = ({ tierId }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [showLocations, setShowLocations] = useState<boolean>(false);

  const {
    groupList,
    page,
    onEndReached,
    loading,
    loadGroups,
    clearGroupsData,
  } = getGetGroupsList();

  const EventTourneyStyles = createEventStyles(theme);

  useFocusEffect(
    useCallback(() => {
      loadGroups({
        page: CountInt.count1,
        limit: PAGE_LIMIT,
        id: tierId,
      });
      return () => {
        clearGroupsData();
      };
    }, []),
  );

  const handlePlayersClick = (item: GroupProps) => {
    setShowLocations(true);
  };
  return (
    <View>
      <FlatList
        data={groupList}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={({ item }) => (
          <RenderGroups item={item} handlePlayersClick={handlePlayersClick} />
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
              })
            : null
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
            renderItem={({ item }) => <RenderPlayers item={item} />}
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
