import { FlatList, Image, ScrollView, View } from 'react-native';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Location_marker, PaddleLocked } from '@assets/images';
import { Fonts, FontSizes } from '@constants/common';
import { useEffect, useState } from 'react';
import { useGetPaddles } from '@redux/hooks/useGetPaddles';

const PaddlePassport = () => {
  const [paddleList, setPaddleList] = useState([]);
  const { getPaddles, paddleData, loading } = useGetPaddles();
  useEffect(() => {
    getPaddles();
  }, []);

  useEffect(() => {
    if (paddleData?.length > 0 && paddleData?.length > 5) {
      addBlankPaddles();
    }
  }, [paddleData]);

  // adding blank data to end for the list
  const addBlankPaddles = () => {
    // TODO: - Need to ask logic for it. ( Need to implement no paddle screen as well )
    let blankPaddles = [
      { isLocked: true, id: 100 },
      { isLocked: true, id: 101 },
    ];
    setPaddleList(prev => [...paddleData, ...blankPaddles]);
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
        <View style={styles.locationView}>
          <Location_marker />
          <Text
            content={item.name}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
            style={styles.address}
            numberOfLines={1}
          />
        </View>
      ) : null}
    </View>
  );
  return (
    <CommonSafeAreaView>
      <Header title={'Labels.myAccount.passport'} goBack={goBack} />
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
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          scrollEnabled={false}
          columnWrapperStyle={styles.columnView}
        />
        <View style={styles.bottomView} />
      </ScrollView>
    </CommonSafeAreaView>
  );
};

export default PaddlePassport;
