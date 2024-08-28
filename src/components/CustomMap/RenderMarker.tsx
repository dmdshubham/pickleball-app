import { FlatList } from 'react-native';
import ShowMarker from './ShowMarker';

const RenderMarker = ({ courts, setSelectedCourt, setSheetVisible }) => {
  return (
    <FlatList
      data={courts}
      renderItem={court => (
        <ShowMarker
          court={court}
          setSelectedCourt={setSelectedCourt}
          setSheetVisible={setSheetVisible}
        />
      )}
      keyExtractor={court => court.court_id}
    />
  );
};

export default RenderMarker;
