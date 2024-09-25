import { ScrollView, View } from 'react-native';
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

const subscriptionList = [
  { label: 'Weekly', monthly: '$12/month', totalAmt: '$3.99/week' },
  { label: 'Yearly', monthly: '$5/month', totalAmt: '$69.99/year' },
  { label: 'Monthly', monthly: '$9.99/mo' },
];

const { note1, note2, note3, note4, note5, note6, note7, note8 } =
  Labels.myAccount.subscriptionScreen;
const planList = [note1, note2, note3, note4, note5, note6, note7, note8];

const Subscription = ({ title, handleBack }: SubscriptionProps) => {
  return (
    <View>
      <Header title={title} goBack={handleBack} />
      <ScrollView style={styles.subContainer}>
        <Text
          content={Labels.myAccount.subscriptionScreen.YourSubscription}
          style={globalStyles.primaryText}
        />

        <ToggleButton />
        <Text
          content={Labels.myAccount.subscriptionScreen.subscriptions}
          style={[globalStyles.primaryText, globalStyles.marginBottom24]}
        />
        <FlatList
          data={subscriptionList}
          renderItem={({ item }) => RenderSubscriptionList({ item })}
          keyExtractor={({ index }) => index + ''}
        />
        <Text
          content={Labels.myAccount.subscriptionScreen.allPlansInclude}
          style={[globalStyles.header2, globalStyles.marginBottom8]}
        />
        <FlatList
          data={planList}
          renderItem={({ item }) => RenderPlanList({ item })}
          keyExtractor={({ index }) => index + ''}
        />
      </ScrollView>
    </View>
  );
};

export default Subscription;
