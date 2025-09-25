import React from 'react';
import {useSelector} from 'react-redux';
import {PIPELINE} from '../../Constants';
import {IState} from '../../Models';
import OverView from './OverView';
import Card from './OverViewCard';
export interface Props {
  navigation: any;
}
const AllVendeeDeals: React.FC<Props> = ({navigation}) => {
  const pipeLineVendeeOverview = useSelector(
    (state: IState) => state.pipeline.pipeLineVendeeOverview
  );
  /**
   * Functional component used to render flatlist item
   * @param param0
   * @returns
   */
  const renderItem = ({item, index}: any) => {
    return <Card navigation={navigation} tab={1} item={item} index={index} />;
  };

  ///////////MAIN RENDER//////////////
  return (
    <OverView
      renderItem={renderItem}
      tab={PIPELINE.VENDEEPOOLTAB}
      data={pipeLineVendeeOverview}
    />
  );
};

export default AllVendeeDeals;
