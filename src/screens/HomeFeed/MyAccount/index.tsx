import { CrossIcon, Logout } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { FlatList, SafeAreaView, TouchableOpacity, View } from 'react-native';
import User from '@assets/images/user';
import Award from '@assets/images/award';
import Court from '@assets/images/court';
import CalendarBlack from '@assets/images/calendarBlack';
import Settings from '@assets/images/settings';
import { styles } from './styles';
import MenuList from './MenuList';
import { getUserRole, useUserRole } from '@utils/authRoles';
import { AuthRoles } from '@enums/ENUM';

interface MyAccountProps {
  handleCrossOnPress: () => void;
  handleItemClick: (label: string) => void;
}

const MyAccount = ({ handleCrossOnPress, handleItemClick }: MyAccountProps) => {
  const role = useUserRole(); 
  const {
    myAccount,
    yourProfile,
    yourPickleballRating,
    yourCourts,
    yourAvailability,
    settings,
    logout,
    changePassword,
    login
  } = Labels.myAccount;
  const menuList = [
    { image: <User />, label: yourProfile },
    { image: <Award />, label: yourPickleballRating },
    { image: <Court />, label: yourCourts },
    { image: <CalendarBlack />, label: yourAvailability },
    { image: <Settings />, label: settings },
    { image: <Logout />, label: changePassword },
    { image: <Logout />, label: getUserRole(role) === AuthRoles.LOGGEDIN_USER ? logout : login },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <TouchableOpacity
        style={styles.crossIconStyle}
        onPress={handleCrossOnPress}>
        <CrossIcon />
      </TouchableOpacity>
      <Text
        content={myAccount}
        style={[globalStyles.primaryText, styles.marginBottom56]}
      />
      <FlatList
        data={menuList}
        renderItem={({ item }) => MenuList(item, handleItemClick)}
        keyExtractor={(item)=>item.label}
      />
    </View>
  );
};

export default MyAccount;
