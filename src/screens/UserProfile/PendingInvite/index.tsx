import { DefaultUserImg } from '@assets/images';
import Header from '@components/Header';
import {
  ButtonRole,
  Color,
  Dimension,
  Fonts,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { goBack } from '@utils/navUtils';
import { Image, SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import Button from '@components/Button';
import { FlatList } from 'react-native-gesture-handler';

const dummyData = [
  { name: 'Dwaine Wright', address: 'New York, NY US', date: '3d', image: '' },
  { name: 'John Jones', address: 'New Hampton, NH', date: '4d', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
];

const PendingInvite = () => {
  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <Header goBack={goBack} />
      <FlatList
        data={dummyData}
        renderItem={({ item }) => {
          return (
            <View style={styles.container}>
              <View style={styles.imageView}>
                {item?.imageUrl ? (
                  <Image
                    source={{ uri: item.imageUrl }}
                    resizeMode={ResizeMode.cover}
                    style={styles.userImageUrl}
                  />
                ) : (
                  <DefaultUserImg
                    height={Dimension.medium4}
                    width={Dimension.medium4}
                  />
                )}
              </View>
              <View style={styles.marginLeft16}>
                <Text style={styles.textStyle} content={item.name} />
                <Text
                  style={styles.locStyle}
                  content={`${item.address} . ${item.date}`}
                />
                <View
                  style={[styles.btnContainer, { marginTop: Spacing.small2 }]}>
                  <Button
                    title={'Buttons.RESEND'}
                    role={ButtonRole.primary}
                    onPress={() => {}}
                    style={styles.btnStyle}
                    titleStyle={[styles.textStyle, { color: Color.black }]}
                  />
                  <Button
                    title={'Buttons.DELETE'}
                    role={ButtonRole.transparentContainerYellow}
                    onPress={() => {}}
                    titleStyle={styles.textStyle}
                    style={[styles.btnStyle, { marginLeft: Spacing.medium2 }]}
                  />
                </View>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default PendingInvite;
