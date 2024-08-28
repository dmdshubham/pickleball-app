import { FlatList } from 'react-native';
import ListItem from '../ListItem';

interface RenderCourtDataProps {
  filteredData: Array<Object>;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: Array<string>;
}

const RenderCourtData = ({
  filteredData,
  handleToggleFavourite,
  favCourtIds,
}: RenderCourtDataProps) => {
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

export default RenderCourtData;
