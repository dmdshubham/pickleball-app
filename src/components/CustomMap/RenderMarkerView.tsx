import { FlatList } from 'react-native';
import ShowMarker from './ShowMarker';

interface RenderMarkerProps {
  courts: Array<Object>;
  setSelectedCourt: (item: string) => void;
  setSheetVisible: (isVisible: boolean) => void;
}

const RenderMarker = ({
  courts,
  setSelectedCourt,
  setSheetVisible,
}: RenderMarkerProps) => {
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
