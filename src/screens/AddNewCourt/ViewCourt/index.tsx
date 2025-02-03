import { ReactNode, useEffect, useMemo, useState } from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { FavouriteSelected, FavouriteUnselected } from '@assets/images';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { styles } from './styles';
import { useRoute } from '@react-navigation/native';
import { goBack } from '@utils/navUtils';
import { openMap } from '@utils/commonUtils';
import { pluralizeCourt } from '../utils';
import { CourtFeatures } from '@enums/ENUM';
import { useDispatch, useSelector } from 'react-redux';
import { resetCourtImageData } from '@redux/reducers/courtImageSlice';
import { ResizeMode } from '@constants/common';
import DefaultCourt1 from '@assets/images/defaultCourt1';
import DefaultCourt2 from '@assets/images/defaultCourt2';
import DefaultCourt3 from '@assets/images/defaultCourt3';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';

interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
  icon_url?: string;
}

const randomSVG = [DefaultCourt1, DefaultCourt2, DefaultCourt3];
const getRandomSVG = () => {
  const randomIndex = Math.floor(Math.random() * randomSVG.length);
  return randomSVG[randomIndex];
};

const ViewCourt = () => {
  const route = useRoute();
  const { courtDetails } = route.params;
  const { courtPicData } = useSelector(state => state?.reducer?.courtImage);
  const dispatch = useDispatch();
  const [favCourtIds, setFavCourtIds] = useState([]);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const { toggleFavourite, favCourtData } = useFavCourtLocation();

  const renderAmenities = (item: AmenitiesListProps, type: string) => (
    <View style={styles.listItem}>
      <View style={styles.amenitiesListIconContainer}>
        {item?.icon_url ? (
          <Image
            source={{ uri: item?.icon_url }}
            style={styles.iconImage}
            resizeMode={ResizeMode.contain}
          />
        ) : null}
      </View>
      <Text
        content={
          type === CourtFeatures.SURFACEFEATURES ? item?.court_type : item?.name
        }
        style={styles.itemText}
      />
    </View>
  );

  const goBackToPrevScreen = () => {
    dispatch(resetCourtImageData());
    goBack();
  };

  const RandomSVG = useMemo(() => getRandomSVG(), [courtDetails.id]);

  const handleToggleFavourite = (id: any) => {
    setFavCourtIds(prevFavCourtIds => {
      const isFavourite = prevFavCourtIds.includes(id);
      const updatedFavCourtIds = isFavourite
        ? prevFavCourtIds.filter(item => item !== id)
        : [...prevFavCourtIds, id];

      setIsFavorite(!isFavourite);
      toggleFavourite(updatedFavCourtIds);

      return updatedFavCourtIds;
    });
  };

  useEffect(() => {
    if (favCourtData?.data?.locations) {
      const locationIds = favCourtData.data.locations.map(
        location => location?.location_id,
      );
      setFavCourtIds(locationIds);
    }
  }, [favCourtData]);

  useEffect(() => {
    if (
      favCourtData?.data?.locations?.length > 0 &&
      courtDetails?.[0]?.location_id
    ) {
      const locationIds = favCourtData.data.locations.map(location =>
        Number(location.location_id),
      );
      const isFav = locationIds.includes(Number(courtDetails[0]?.location_id));
      setIsFavorite(isFav);
    }
  }, [favCourtData, courtDetails]);

  return (
    <CommonSafeAreaView style={styles.mainContainer}>
      <View style={styles.container}>
        {courtPicData?.url ? (
          <ImageBackground
            source={{ uri: courtPicData?.url }}
            style={styles.image}>
            <TouchableOpacity
              style={styles.favoriteIcon}
              onPress={() =>
                handleToggleFavourite(courtDetails[0]?.location_id)
              }>
              {isFavorite ? <FavouriteSelected /> : <FavouriteUnselected />}
            </TouchableOpacity>
          </ImageBackground>
        ) : (
          <View>
            <RandomSVG />
            <TouchableOpacity
              style={styles.favoriteIcon}
              onPress={() =>
                handleToggleFavourite(courtDetails[0]?.location_id)
              }>
              {isFavorite ? <FavouriteSelected /> : <FavouriteUnselected />}
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.courtContainer}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} content={courtDetails[0]?.court_name} />
          </View>
          <View style={styles.courtInfo}>
            <Text
              style={styles.courtsCount}
              content={`${pluralizeCourt(courtDetails[0]?.total_courts)} • ${courtDetails[0]?.type}`}
            />
          </View>
          <View>
            <FlatList
              data={courtDetails[0]?.surface_features}
              keyExtractor={item => item.id}
              renderItem={({ item }) =>
                renderAmenities(item, CourtFeatures.SURFACEFEATURES)
              }
            />
          </View>
          <View>
            <FlatList
              data={courtDetails[0]?.net_lines}
              keyExtractor={item => item.id}
              renderItem={({ item }) =>
                renderAmenities(item, CourtFeatures.NETLINES)
              }
            />
          </View>
          <View style={styles.horizontalRule} />
        </View>
      </View>
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          backTitle={'Buttons.BACK'}
          nextTitle={'Buttons.DIRECTIONS'}
          onBackPress={() => goBackToPrevScreen()}
          onNextPress={() =>
            openMap(
              courtDetails[0]?.latitude,
              courtDetails[0]?.longitude,
              courtDetails[0]?.full_address,
            )
          }
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default ViewCourt;
