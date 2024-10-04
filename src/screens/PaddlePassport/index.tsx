import { FlatList, ScrollView, View } from 'react-native';
import { Labels } from '@constants/labels';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';

import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { Location_marker, PaddleIcon, PaddleLocked } from '@assets/images';
import { Fonts, FontSizes } from '@constants/common';
import { PaddleList } from '../../data/DummyDataList';
import { useEffect, useState } from 'react';

const PaddlePassport = () => {
  const [paddleList, setPaddleList] = useState(PaddleList)
  useEffect(() => {

  }, [])
  const renderPaddle = ({ item, index }) => (
    <View style={styles.paddleContainer}>
      {
        item.isUnlocked ?
          <PaddleLocked style={styles.paddleIcon} /> :
          <PaddleLocked style={styles.paddleIcon} />
      }
      <View style={styles.locationView}>
        <Location_marker />
        <Text
          content={item.location}
          fontFamily={Fonts.sfProRegular}
          fontSize={FontSizes.fontSmall2}
          style={styles.address}
          numberOfLines={1}
        />
      </View>
    </View>
  )
  return (
    <CommonSafeAreaView>
      <Header title={Labels.myAccount.passport} goBack={goBack} />
      <ScrollView
        nestedScrollEnabled={true}
        style={styles.subContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text
          content={Labels.paddlePassport.YourPassport}
          style={globalStyles.primaryText}
        />
        <FlatList
          data={paddleList}
          extraData={paddleList}
          renderItem={renderPaddle}
          numColumns={2}
          keyExtractor={(item) => item.paddleId}
          contentContainerStyle={styles.listContainer}
          scrollEnabled={false}
          columnWrapperStyle={styles.columnView}
        />
      </ScrollView>
    </CommonSafeAreaView>
  );
};

export default PaddlePassport;
