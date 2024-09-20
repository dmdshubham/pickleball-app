import { FlatList } from 'react-native';
import ListItem from './ListItem';

interface CourtsListProps {
  filteredData: Array<object>;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: Array<string>;
}

const CourtsList = ({
  filteredData,
  handleToggleFavourite,
  favCourtIds,
}: CourtsListProps) => {
  return (
    <FlatList
      data={filteredData}
      keyExtractor={item => item.court_id.toString()}
      renderItem={({ item }) => (
        <ListItem
          item={item}
          handleToggleFavourite={handleToggleFavourite}
          favCourtIds={favCourtIds}
        />
      )}
    />
  );
};

export default CourtsList;
