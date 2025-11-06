import EmptyCourt from '@components/EmptyCourt';
import { CountInt, PointValue } from '@constants/common';
import { useCourtsFilters } from '@redux/hooks/useCourtsFilters';
import globalStyles from '@styles/globalStyles';
import { FlatList, FlatListProps, View } from 'react-native';
import { Court } from '../../types/common';
import ListItem from './ListItem';
import { t } from 'i18next';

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
  noCourtsMode?: boolean;
  miles?: number;
  onChangeFilters?: () => void;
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
  noCourtsMode = true,
  onChangeFilters,
}: CourtsListProps) => {
  const { sliderValue: courtSliderValue } = useCourtsFilters();

  const handleEndReached = (event: any) => {
    if (
      filteredData &&
      filteredData.length > 0 &&
      typeof onEndReached === 'function'
    ) {
      onEndReached(event);
    }
  };

  return (
    <FlatList
      data={filteredData ?? []}
      onEndReachedThreshold={onEndReachedThreshold}
      contentContainerStyle={globalStyles.paddingBottom64}
      onEndReached={handleEndReached}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item, index) => `${item?.location_id}-${index}`}
      scrollEnabled={scrollEnabled}
      nestedScrollEnabled
      refreshControl={refreshControl}
      scrollEventThrottle={scrollEventThrottle}
      initialNumToRender={CountInt.count20}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={
        <View>
          {!loading && (
            <EmptyCourt
              title={t('Labels.addCourt.noCourtsMode', {
                miles: courtSliderValue,
              })}
              noCourtsMode={noCourtsMode}
              miles={courtSliderValue}
              onChangeFilters={onChangeFilters}
            />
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
