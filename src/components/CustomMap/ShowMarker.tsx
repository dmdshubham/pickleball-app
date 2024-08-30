import { PickleballCourt } from '@assets/images';
import FavouriteCourtMarker from '@assets/images/favouriteCourtMarker';
import { Pressable } from 'react-native';
import { Marker } from 'react-native-maps';

const ShowMarker = ({ court, setSelectedCourt, setSheetVisible }) => {
  return (
    <Marker
      key={court.item.court_id}
      coordinate={{
        latitude: court.item.coordinates?.latitude,
        longitude: court.item.coordinates?.longitude,
      }}>
      <Pressable
        onPress={() => {
          setSelectedCourt(court);
          setSheetVisible(true);
        }}>
        {court.isFav ? <FavouriteCourtMarker /> : <PickleballCourt />}
      </Pressable>
    </Marker>
  );
};
export default ShowMarker;
