import { FlatList, FlatListProps, View } from 'react-native';
import ListItem from './ListItem';
import { Court } from '../../types/common';
import EmptyCourt from '@components/EmptyCourt';
import { t } from 'i18next';
import { CountInt } from '@constants/common';
import globalStyles from '@styles/globalStyles';

interface CourtsListProps {
  filteredData: Court[] | null;
  handleToggleFavourite: (id: string | number) => void;
  favCourtIds: Array<number>;
  onPressCall?: boolean;
  scrollEnabled?: boolean;
  screen?: string;
  selectedItem?: number | null;
  setSelectedItem?: (id: number | null) => void;
  isBorderSelection?: boolean;
  onEndReached?: FlatListProps<FlatList>['onEndReached'];
  onEndReachedThreshold?: FlatListProps<FlatList>['onEndReachedThreshold'];
  ListFooterComponent?: FlatListProps<FlatList>['ListFooterComponent'];
  refreshControl?: FlatListProps<FlatList>['refreshControl'];
  scrollEventThrottle?: FlatListProps<FlatList>['scrollEventThrottle'];
  hideDistance?: boolean;
  loading?: boolean;
}

const CourtsList = ({
  filteredData,
  handleToggleFavourite,
  favCourtIds,
  onPressCall,
  scrollEnabled = false,
  selectedItem,
  setSelectedItem,
  isBorderSelection,
  onEndReached,
  onEndReachedThreshold,
  ListFooterComponent,
  refreshControl,
  scrollEventThrottle,
  hideDistance,
  loading,
}: CourtsListProps) => {
  const handleEndReached = () => {
    if (filteredData && filteredData.length > 0) {
      onEndReached();
    }
  };

  return (
    <FlatList
      data={filteredData ?? []}
      onEndReachedThreshold={onEndReachedThreshold}
      contentContainerStyle={globalStyles.paddingBottom64}
      onEndReached={handleEndReached}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item, index) => `${item?.court_id}-${index}`}
      scrollEnabled={scrollEnabled}
      nestedScrollEnabled
      refreshControl={refreshControl}
      scrollEventThrottle={scrollEventThrottle}
      ListEmptyComponent={
        <View>
          {!loading && (
            <EmptyCourt title={t('Labels.exploreScreen.EmptyCourt')} />
          )}
        </View>
      }
      renderItem={({ item }) => (
        <ListItem
          item={item}
          handleToggleFavourite={handleToggleFavourite}
          favCourtIds={favCourtIds}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          isBorderSelection={isBorderSelection}
          hideDistance={hideDistance}
        />
      )}
      ListFooterComponent={
        filteredData && filteredData?.length > CountInt.count0
          ? ListFooterComponent
          : null
      }
    />
  );
};

export default CourtsList;
