import { FlatList, TouchableOpacity } from 'react-native';
import ListItem from './ListItem';
import { navigate } from '@utils/navUtils';
import { COURT_INFO } from '@constants/screens';

interface CourtsListProps {
  filteredData: Array<{ court_id: string }>;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: Array<string>;
  onPressCall?: boolean;
}

const CourtsList = ({ 
  filteredData, 
  handleToggleFavourite, 
  favCourtIds, 
  onPressCall 
}: CourtsListProps) => {
  return (
    <FlatList
      data={filteredData}
      keyExtractor={item => item.court_id.toString()}
      scrollEnabled={false}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={onPressCall ? () => navigate(COURT_INFO, { courtId: item.court_id }) : null}
        >
          <ListItem
            item={item}
            handleToggleFavourite={handleToggleFavourite}
            favCourtIds={favCourtIds}
          />
        </TouchableOpacity>
      )}
    />
  );
};

export default CourtsList;
