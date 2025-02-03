import React from 'react';
import { View } from 'react-native';
import { leaderBoardStyles } from '../styles';
import LeaderBoardTable from '../components/LeaderBoardTable';
import { playerData } from '../../../data/DummyDataList';

const LeaderBoard = () => {
  return (
    <View style={leaderBoardStyles.container}>
      <LeaderBoardTable isDoubleTables={false} poolTitle="Pool 1" data={playerData} />
    </View>
  );
};

export default LeaderBoard;
