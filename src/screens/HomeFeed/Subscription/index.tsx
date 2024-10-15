import { SafeAreaView, ScrollView, View } from 'react-native';
import { Labels } from '@constants/labels';
import Header from '@components/Header';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import ToggleButton from './ToggleButton';
import RenderSubscriptionList from './RenderSubscriptionList';
import { FlatList } from 'react-native-gesture-handler';
import RenderPlanList from './RenderPlanList';
import { styles } from './styles';
import {
  PlanList,
  SubscriptionList,
  SubscriptionToggleBtnData,
} from '../../../data/DummyDataList';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const Subscription = () => {
  return (
    <CommonSafeAreaView>
      <Header title={'Labels.myAccount.subscription'} goBack={goBack} />
      <ScrollView nestedScrollEnabled={true} style={styles.subContainer}>
        <Text
          content={'Labels.myAccount.subscriptionScreen.YourSubscription'}
          style={globalStyles.primaryText}
        />

        <ToggleButton subscriptionToggleBtnData={SubscriptionToggleBtnData} />
        <Text
          content={'Labels.myAccount.subscriptionScreen.subscriptions'}
          style={[globalStyles.primaryText, globalStyles.marginBottom24]}
        />
        <FlatList
          data={SubscriptionList}
          renderItem={({ item }) => RenderSubscriptionList({ item })}
          keyExtractor={({ item, index }) => index + item}
          scrollEnabled={false}
        />
        <Text
          content={'Labels.myAccount.subscriptionScreen.allPlansInclude'}
          style={[globalStyles.header2, globalStyles.marginBottom8]}
        />
        <FlatList
          data={PlanList}
          renderItem={({ item }) => RenderPlanList({ item })}
          keyExtractor={({ item, index }) => index + item}
          scrollEnabled={false}
        />
      </ScrollView>
    </CommonSafeAreaView>
  );
};

export default Subscription;
