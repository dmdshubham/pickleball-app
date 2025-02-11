import { FlatList, FlatListProps } from 'react-native';
import ListItem from './ListItem';
import { Court } from '../../types/common';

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
  refreshControl?: FlatListProps<FlatList>['refreshControl']
  scrollEventThrottle?:FlatListProps<FlatList>['scrollEventThrottle']
  hideDistance?: boolean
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
  hideDistance
}: CourtsListProps) => {
  return (
    <FlatList
      data={filteredData ?? []}
      onEndReachedThreshold={onEndReachedThreshold}
      onEndReached={onEndReached}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item, index) => `${item?.court_id}-${index}`}
      scrollEnabled={scrollEnabled}
      nestedScrollEnabled
      refreshControl={refreshControl}
      scrollEventThrottle={scrollEventThrottle}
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
      ListFooterComponent={ListFooterComponent}
    />
  );
};

export default CourtsList;
