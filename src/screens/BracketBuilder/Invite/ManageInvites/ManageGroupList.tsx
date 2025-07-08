import { CrossIcon } from '@assets/images';
import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import TouchableOpacity from '@components/Touchable';
import { Fonts, FontSizes, FontWeight, Opacity } from '@constants/common';
import { createAndPlayStyles } from '@screens/BracketBuilder/styles';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { t } from 'i18next';
import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { dummyManageInvites } from '../../../../data/DummyDataList';
import EmptyListComponent from '../components/EmptyComponent';
import { InviteProps } from '../types';
import RenderGroups from './renderGroups';
import RenderPlayers from './renderPlayers';
import { createStyles } from './style';

export const ManageGroupList: React.FC<InviteProps> = ({ groupData }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [showLocations, setShowLocations] = useState<boolean>(false);

  const handlePlayersClick = (item: GroupProps) => {
    setShowLocations(true);
  };
  return (
    <View>
      <FlatList
        data={groupData}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={({ item }) => (
          <RenderGroups item={item} handlePlayersClick={handlePlayersClick} />
        )}
        contentContainerStyle={styles.marginTop16}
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
