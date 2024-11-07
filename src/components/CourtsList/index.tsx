import { FlatList } from 'react-native';
import ListItem from './ListItem';

interface CourtsListProps {
  filteredData: Array<{ court_id: string }>;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: Array<string>;
  onPressCall?: boolean;
  scrollEnabled?: boolean;
  screen?: string;
}

const CourtsList = ({
  filteredData,
  handleToggleFavourite,
  favCourtIds,
  onPressCall,
  scrollEnabled = false,
  screen,
  selectedItem,
  setSelectedItem,
}: CourtsListProps) => {
  return (
    <FlatList
      data={filteredData}
      showsVerticalScrollIndicator={false}
      keyExtractor={item => item.court_id.toString()}
      scrollEnabled={scrollEnabled}
      renderItem={({ item }) => (
        <ListItem
          item={item}
          handleToggleFavourite={handleToggleFavourite}
          favCourtIds={favCourtIds}
          screen={screen}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
        />
      )}
    />
  );
};

export default CourtsList;
