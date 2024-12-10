import { View, Image, ImageBackground, FlatList } from 'react-native';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { styles } from './styles';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { VIEW_COURT } from '@constants/screens';
import { useRoute } from '@react-navigation/native';
import { Color, ResizeMode } from '@constants/common';
import { getLocationByID } from '@apis/Services/courtsApiService';
import { goBack, navigate } from '@utils/navUtils';
import { pluralizeCourt } from '../utils';
import { CourtFeatures } from '@enums/ENUM';
import { useSelector } from 'react-redux';
import { WON_GAME } from '@assets/images';

interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
  icon_url: string;
}

const AddCourtSuccess = () => {
  const [courtDetails, setCourtDetails] = useState([]);
  const route = useRoute();
  const { location_id } = route.params;
  const { courtPicData } = useSelector(state => state?.reducer?.courtImage);

  useEffect(() => {
    const getLocationDetails = async () => {
      const data = await getLocationByID(location_id);
      setCourtDetails(data.location);
    };
    getLocationDetails();
  }, [location_id]);

  const renderCombinedCourtInfo = (item: AmenitiesListProps, type: string) => (
    <View style={styles.listItem}>
      <View style={styles.amenitiesListIconContainer}>
        {item?.icon_url ? (
          <Image
            source={{ uri: item.icon_url }}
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

  const imageSource = courtPicData?.url ? { uri: courtPicData.url } : WON_GAME;

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <ImageBackground
          source={imageSource}
          resizeMode="cover"
          style={styles.image}>
          <LinearGradient
            colors={[Color.lightBlack, Color.black]}
            style={styles.linearGradient}>
            <View style={styles.courtContainer}>
              <Text
                style={styles.title}
                content={courtDetails[0]?.full_address}
              />
              <View style={styles.courtInfo}>
                <Text
                  style={styles.courtsCount}
                  content={`${pluralizeCourt(courtDetails[0]?.total_courts)} • ${courtDetails[0]?.type}`}
                />
              </View>
              <View>
                <FlatList
                  data={courtDetails[0]?.surface_features}
                  numColumns={2}
                  keyExtractor={item => item.id}
                  renderItem={({ item }) =>
                    renderCombinedCourtInfo(item, CourtFeatures.SURFACEFEATURES)
                  }
                />
              </View>
              <View>
                <FlatList
                  data={courtDetails[0]?.net_lines}
                  numColumns={2}
                  keyExtractor={item => item.id}
                  renderItem={({ item }) =>
                    renderCombinedCourtInfo(item, CourtFeatures.NETLINES)
                  }
                />
              </View>
              <Text
                style={styles.facilitiesStyle}
                content={courtDetails[0]?.amenities
                  .map(item => item.Name)
                  .join(' • ')}
              />
              <View style={styles.bottomSpace}>
                <OnboardingFooter
                  backTitle={'Buttons.VIEW_COURT'}
                  nextTitle={'Buttons.NEXT'}
                  onBackPress={() =>
                    navigate(VIEW_COURT, { courtDetails: courtDetails })
                  }
                  onNextPress={() => goBack()}
                />
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </View>
    </View>
  );
};

export default AddCourtSuccess;
