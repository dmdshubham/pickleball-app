import { FlatList, TouchableOpacity } from 'react-native';
import ListItem from './ListItem';
import { navigate } from '@utils/navUtils';
import { COURT_INFO, CREATE_NEW_GAME } from '@constants/screens';

interface CourtsListProps {
  filteredData: Array<{ court_id: string }>;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: Array<string>;
  onPressCall?: boolean;
  scrollEnabled?: boolean;
  screen?: string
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
        <TouchableOpacity
          onPress={
            onPressCall && screen !== CREATE_NEW_GAME
              ? () => navigate(COURT_INFO, { courtId: item.court_id })
              : null
          }>
          <ListItem
            item={item}
            handleToggleFavourite={handleToggleFavourite}
            favCourtIds={favCourtIds}
            screen={screen}
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
          />
        </TouchableOpacity>
      )}
    />
  );
};

export default CourtsList;
