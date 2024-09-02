import Text from '@components/Text';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { styles } from './styles';
import { useSelector } from 'react-redux';
import { Color } from '@constants/common';
import { Labels } from '@constants/labels';
import { DuprLogo } from '@assets/images';

const DuprRatingCard = () => {
  const duprData = useSelector(state => state.reducer.duprSlice);

  return (
    <LinearGradient
      colors={[Color.darkBlue, Color.lightBlue]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}>
      <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'flex-end'}}>
        <Text content={`ID: ${duprData.duprId}`} style={styles.idText} />
        <View style={{marginLeft: 60, marginBottom: 10}}><DuprLogo/></View>
      </View>
      <View style={styles.innerCard}>
        <View style={[styles.subCard, styles.subCardContent]}>
          <Text content={Labels.setStatus.Doubles} style={styles.typeText} />
          <Text content={duprData.stats.doubles} style={styles.ratingText} />
        </View>
        <View style={[styles.subCard, styles.secondCardContent]}>
          <Text content={Labels.setStatus.Singles} style={styles.typeText} />
          <Text content={duprData.stats.singles} style={styles.ratingText} />
        </View>
      </View>
    </LinearGradient>
  );
};

export default DuprRatingCard;
