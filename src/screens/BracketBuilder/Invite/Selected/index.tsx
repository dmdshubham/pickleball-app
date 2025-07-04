import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useIsFocused } from '@react-navigation/native';
import { GroupProps } from '@screens/GameInvite/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import EmptyListComponent from '../components/EmptyComponent';
import GroupList from '../components/Groups';
import { InviteProps } from '../types';
import { createStyles } from './style';

const InviteSelected: React.FC<InviteProps> = ({ gameId, gameDayId }) => {
  const isFocused = useIsFocused();
  const [rerenderFlag, setRerenderFlag] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const loading = false;

  const renderGroups = ({ item }: { item: GroupProps; index: number }) => {
    const isChecked = selectedGroups.includes(item.id);
    return (
      <GroupList
        groupImage={item.group_image}
        groupName={item.group_name}
        playerCount={item?.member_images?.length || 0}
        checked={isChecked}
        disabled={!!item?.is_invited}
        onToggle={() => handleCheckBoxToggle(item.id)}
      />
    );
  };
  return (
    <View style={styles.friendsContainer}>
      {loading && isFocused ? (
        <ActivityIndicatorComponent visible={loading && isFocused} />
      ) : null}
      <FlatList
        data={[]}
        extraData={rerenderFlag}
        keyExtractor={(_, index) => index.toString()}
        scrollEnabled={true}
        renderItem={renderGroups}
        contentContainerStyle={styles.playerList}
        ListEmptyComponent={
          !loading && (
            <EmptyListComponent text={'Labels.brackets.noSelectedToShowYet'} />
          )
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

export default InviteSelected;
