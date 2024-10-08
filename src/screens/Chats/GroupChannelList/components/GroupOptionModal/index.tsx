import React from 'react';
import { View, Modal, TouchableWithoutFeedback, Switch, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import styles from './styles';
import { Color, Spacing } from '@constants/common';
import LeaveIcon from '@assets/images/leaveIcon';
import globalStyles from '@styles/globalStyles';
import { Labels } from '@constants/labels';
import { GroupOptionModalProps } from './type';

const GroupOptionModal = ({ visible, onClose, onChangeToggle, leaveChannel, selectedChannel, muteStatus }: GroupOptionModalProps) => {

    const closeModal = () => {
        onClose()
    };

    return (
        <Modal
            transparent
            visible={visible}
            animationType="fade"
            onRequestClose={closeModal}
        >
            <TouchableWithoutFeedback onPress={closeModal}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.bottomSheet}>
                            <View>
                                <Text
                                    content={selectedChannel?.name || Labels.chatFeed.UnnamedGroup}
                                    style={styles.channelHeader}
                                />
                                <View style={[styles.spaceBetweenView, { marginTop: Spacing.large2 }]}>

                                    <Text
                                        content={Labels.chatFeed.PushNotifications}
                                        style={styles.notificationText}
                                    />
                                    <Switch
                                        trackColor={{ false: Color.lightGrey, true: Color.arcticLime }}
                                        thumbColor={Color.chineseBlack}
                                        ios_backgroundColor={Color.lightGrey}
                                        onValueChange={onChangeToggle}
                                        value={muteStatus}
                                    />
                                </View>
                                <TouchableOpacity
                                    onPress={() => leaveChannel()}
                                    style={[globalStyles.points, { marginTop: Spacing.large2 }]}>
                                    <LeaveIcon />
                                    <Text
                                        content={Labels.chatFeed.LeaveChannel}
                                        style={styles.leaveChanneltext}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};
export default GroupOptionModal;
