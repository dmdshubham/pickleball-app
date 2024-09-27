import { SafeAreaView, ScrollView, View } from 'react-native';
import { Labels } from '@constants/labels';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import ToggleButton from './ToggleButton';
import RenderSubscriptionList from './RenderSubscriptionList';
import { FlatList } from 'react-native-gesture-handler';
import RenderPlanList from './RenderPlanList';
import { SubscriptionProps } from './types';
import { styles } from './styles';
import {
  PlanList,
  SubscriptionList,
  SubscriptionToggleBtnData,
} from '../../../data/DummyDataList';

const Subscription = ({ title, handleBack }: SubscriptionProps) => {
  return (
    <View>
      <Header title={title} goBack={handleBack} />
      <ScrollView nestedScrollEnabled={true} style={styles.subContainer}>
        <Text
          content={Labels.myAccount.subscriptionScreen.YourSubscription}
          style={globalStyles.primaryText}
        />

        <ToggleButton subscriptionToggleBtnData={SubscriptionToggleBtnData} />
        <Text
          content={Labels.myAccount.subscriptionScreen.subscriptions}
          style={[globalStyles.primaryText, globalStyles.marginBottom24]}
        />
        <FlatList
          key={'12'}
          data={SubscriptionList}
          renderItem={({ item }) => RenderSubscriptionList({ item })}
          keyExtractor={({ item, index }) => index + item}
          scrollEnabled={false}
        />
        <Text
          content={Labels.myAccount.subscriptionScreen.allPlansInclude}
          style={[globalStyles.header2, globalStyles.marginBottom8]}
        />
        <FlatList
          key={'123'}
          data={PlanList}
          renderItem={({ item }) => RenderPlanList({ item })}
          keyExtractor={({ item, index }) => index + item}
          scrollEnabled={false}
        />
      </ScrollView>
    </View>
  );
};

export default Subscription;
