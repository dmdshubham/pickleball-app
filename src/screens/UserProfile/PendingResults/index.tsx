import { useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { FlatList } from 'react-native-gesture-handler';
import { dummyPendingResults } from '../../../data/DummyDataList';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import { styles } from './styles';
import ResultScoreCard from './component/ResultScoreCard';

const PendingResults = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeAreaStyle}>
      <Header
        goBack={goBack}
        titleStyle={globalStyles.headerTitle}
        containerStyle={globalStyles.headerContainer}
        title="Buttons.BACK"
      />
      <View style={{ paddingHorizontal: 20, marginTop: 20, flex: 1 }}>
        <FlatList
          data={dummyPendingResults}
          keyExtractor={item => item.id}
          ListHeaderComponent={
            <View>
              <Text
                content={'Labels.brackets.pendingResults'}
                style={styles.headText}
              />
              <Text
                content={'Labels.brackets.pendingResultsDesc'}
                style={styles.descText}
              />
              <Text
                content={'Labels.brackets.noPendingResults'}
                style={[styles.descText, styles.marginTopL2]}
              />
            </View>
          }
          renderItem={({ item }) => (
            <ResultScoreCard
              date={item.date}
              time={item.time}
              location={item.location}
              scores={item.scores}
              team1={item.team1}
              team2={item.team2}
              myResponse={item.myResponse}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default PendingResults;
