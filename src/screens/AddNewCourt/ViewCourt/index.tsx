import { ReactNode } from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { FavouriteUnselected } from '@assets/images';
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

interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
  icon_url?: string;
}

const ViewCourt = () => {
  const route = useRoute();
  const { courtDetails } = route.params;
  const { courtPicData } = useSelector(state => state?.reducer?.courtImage);
  const dispatch = useDispatch();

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

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <ImageBackground
          source={{ uri: courtPicData?.url }}
          style={styles.image}>
          <TouchableOpacity style={styles.favoriteIcon}>
            <FavouriteUnselected />
          </TouchableOpacity>
        </ImageBackground>

        <View style={styles.courtContainer}>
          <View style={styles.titleContainer}>
            <Text
              style={styles.title}
              content={courtDetails[0]?.full_address}
            />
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
    </View>
  );
};

export default ViewCourt;
