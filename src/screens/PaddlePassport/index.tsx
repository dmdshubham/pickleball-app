import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { goBack, navigate } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Location_marker, PaddleLocked } from '@assets/images';
import { BlankPaddle, Fonts, FontSizes } from '@constants/common';
import { useEffect, useState } from 'react';
import { useGetPaddles } from '@redux/hooks/useGetPaddles';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { COURT_INFO } from '@constants/screens';

const PaddlePassport = () => {
  const [paddleList, setPaddleList] = useState([]);
  const { getPaddles, paddleData, loading } = useGetPaddles();
  useEffect(() => {
    getPaddles();
  }, []);

  useEffect(() => {
    if (paddleData?.length >= 0 && paddleData?.length < 6) {
      addBlankPaddles(paddleData);
    } else if(paddleData?.length && paddleData?.length % 2 != 0){
      addBlankPaddle(paddleData)
    } else {
      setPaddleList(paddleData);
    }
  }, [paddleData]);

  // adding blank data to end for the list
  const addBlankPaddles = (unlockedPaddles: any) => {
    for (let index = unlockedPaddles.length; index < 6; index++) {
      unlockedPaddles = [...unlockedPaddles, BlankPaddle]
    }
    setPaddleList(unlockedPaddles);
  };

  const addBlankPaddle = (unlockedPaddles: any) => {
    const updatedPaddles = [...unlockedPaddles, BlankPaddle];
    setPaddleList(updatedPaddles);
  };

  const openCourtInfo = (location_id : number) => {
    navigate(COURT_INFO, { courtId: location_id });
  };

  const renderPaddle = ({ item, index }) => (
    <View style={styles.paddleContainer}>
      {item.isLocked ? (
        <PaddleLocked style={styles.paddleIcon} />
      ) : (
        <Image
          source={{ uri: item.image }}
          style={styles.paddleIcon}
          resizeMode="contain"
        />
      )}
      {!item.isLocked ? (
        <TouchableOpacity 
          style={styles.locationView} 
          onPress={()=>openCourtInfo(item?.location_id)}
        >
          <Location_marker />
          <Text
            content={item.name}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
            style={styles.address}
            numberOfLines={1}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
  return (
    <CommonSafeAreaView>
      <Header title={'Labels.myAccount.passport'} goBack={goBack} />
      {loading ? (
        <ActivityIndicatorComponent visible={true} />
      ) : (
        <ScrollView
          nestedScrollEnabled={true}
          style={styles.subContainer}
          showsVerticalScrollIndicator={false}>
          <Text
            content={'Labels.paddlePassport.YourPassport'}
            style={globalStyles.primaryText}
          />
          <FlatList
            data={paddleList}
            extraData={paddleList}
            renderItem={renderPaddle}
            numColumns={2}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnView}
          />
          <View style={styles.bottomView} />
        </ScrollView>
      )}
    </CommonSafeAreaView>
  );
};

export default PaddlePassport;
