import Text from '@components/Text';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { useSelector } from 'react-redux';
import { Color } from '@constants/common';
import { DuprLogo } from '@assets/images';
import DoublesHuman from '@assets/images/doublesHuman';
import SinglesHuman from '@assets/images/singlesHuman';
import { useTranslation } from 'react-i18next';

const DuprRatingCard = () => {
  const duprData = useSelector(state => state.reducer.duprSlice);
  const { t } = useTranslation();

  return (
    <LinearGradient
      colors={[Color.darkBlue, Color.lightBlue]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={styles.mainConteiner}>
        <Text
          content={`${t('Labels.common.Id')}: ${duprData.duprId}`}
          style={styles.idText}
        />
        <View style={styles.duprLogo}>
          <DuprLogo />
        </View>
      </View>
      <View style={styles.innerCard}>
        <View style={[styles.subCard, styles.subCardContent]}>
          <View style={styles.doublesContainer}>
            <Text
              content={'Labels.setStatus.Doubles'}
              style={styles.typeText}
            />
            <DoublesHuman />
          </View>
          <Text content={duprData?.stats?.doubles} style={styles.ratingText} />
        </View>
        <View style={[styles.subCard, styles.secondCardContent]}>
          <View style={styles.singlesContainer}>
            <Text
              content={'Labels.setStatus.Singles'}
              style={styles.typeText}
            />
            <SinglesHuman />
          </View>
          <Text content={duprData?.stats?.singles} style={styles.ratingText} />
        </View>
      </View>
    </LinearGradient>
  );
};

export default DuprRatingCard;
