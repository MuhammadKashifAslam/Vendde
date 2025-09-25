import React from 'react';
import {useSelector} from 'react-redux';
import {PIPELINE} from '../../Constants';
import {IState} from '../../Models';
import OverView from './OverView';
import Card from './OverViewCard';
export interface Props {
  navigation: any;
}
const AllMemberDeals: React.FC<Props> = ({navigation}) => {
  const pipeLineMemberOverview = useSelector(
    (state: IState) => state.pipeline.pipeLineMemberOverview
  );

  /**
   * Functional component used to render flatlist item
   * @param param0
   * @returns
   */
  const renderItem = ({item, index}: any) => {
    return <Card navigation={navigation} tab={3} item={item} index={index} />;
  };
  return (
    <OverView
      renderItem={renderItem}
      tab={PIPELINE.MEMBERTAB}
      data={pipeLineMemberOverview}
    />
  );
};

export default AllMemberDeals;
