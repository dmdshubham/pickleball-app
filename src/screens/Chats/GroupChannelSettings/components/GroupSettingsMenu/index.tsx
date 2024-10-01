import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { RightArrow, Search } from '@assets/images';
import styles from './styles';
import YellowBellIcon from '@assets/images/yellow_bellIcon';
import ToggleSwitch from '@components/ToggleSwitch';
import MemberIcon from '@assets/images/members';
import { Color, Spacing } from '@constants/common';
import ChatGameIcon from '@assets/images/chatGameIcon';
import ChatCourtsIcon from '@assets/images/chatCourtsIcon';
import LeaveIcon from '@assets/images/leaveIcon';
import InviteLink from '@components/InviteLink';
import { GameInviteLink } from '../../../../../data/DummyDataList';

const GroupSettingsMenu = ({ onChangeToggle, onPressMember }: any) => {

    return (
        <View style={styles.menuContainer}>
            <View style={styles.menuItem}>
                <View style={styles.rowCenter}>
                    <YellowBellIcon />
                    <Text
                        content={Labels.chatFeed.notifications}
                        style={styles.menuTextStyle}
                    />
                </View>
                <ToggleSwitch onChangeToggle={onChangeToggle} />
            </View>
            <TouchableOpacity
                style={styles.menuItem}
                onPress={() => onPressMember()}
            >
                <View style={styles.rowCenter}>
                    <MemberIcon />
                    <Text
                        content={Labels.chatFeed.members}
                        style={styles.menuTextStyle}
                    />
                </View>
                <View style={styles.rowCenter}>
                    <Text
                        content={Labels.chatFeed.subtitle}
                        style={styles.menuTextStyle}
                    />
                    <RightArrow color={Color.white} height={Spacing.large4} width={Spacing.large4} />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={() => { }}>
                <View style={styles.rowCenter}>
                    <ChatGameIcon />
                    <Text
                        content={Labels.exploreScreen.Game}
                        style={styles.menuTextStyle}
                    />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={() => { }}>
                <View style={styles.rowCenter}>
                    <ChatCourtsIcon />
                    <Text
                        content={Labels.exploreScreen.Courts}
                        style={styles.menuTextStyle}
                    />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={() => { }}>
                <View style={styles.rowCenter}>
                    <Search />
                    <Text
                        content={Labels.chatFeed.searchGroup}
                        style={styles.menuTextStyle}
                    />
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
                <View style={styles.rowCenter}>
                    <LeaveIcon />
                    <Text
                        content={Labels.chatFeed.leaveGroup}
                        style={styles.menuTextStyle}
                    />
                </View>
            </TouchableOpacity>
            <View style={styles.inviteLinkContainer}>
                <InviteLink link={GameInviteLink} />
            </View>
        </View>
    );
};
export default GroupSettingsMenu;
