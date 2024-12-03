import { FlatList } from 'react-native';
import ListItem from './ListItem';
import { Court } from '../../types/common';

interface CourtsListProps {
  filteredData: Court[];
  handleToggleFavourite: (id: string | number) => void;
  favCourtIds: Array<number>;
  onPressCall?: boolean;
  scrollEnabled?: boolean;
  screen?: string;
  selectedItem?: number | null;
  setSelectedItem?: (id: number | null) => void;
  isBorderSelection?:boolean
}

const CourtsList = ({
  filteredData,
  handleToggleFavourite,
  favCourtIds,
  onPressCall,
  scrollEnabled = false,
  selectedItem,
  setSelectedItem,
  isBorderSelection
}: CourtsListProps) => {
  return (
    <FlatList
      data={filteredData}
      showsVerticalScrollIndicator={false}
      keyExtractor={item => `${item?.court_id?.toString()+''+item?.location_id}`}
      scrollEnabled={scrollEnabled}
      renderItem={({ item }) => (
        <ListItem
          item={item}
          handleToggleFavourite={handleToggleFavourite}
          favCourtIds={favCourtIds}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          isBorderSelection={isBorderSelection}
        />
      )}
    />
  );
};

export default CourtsList;
