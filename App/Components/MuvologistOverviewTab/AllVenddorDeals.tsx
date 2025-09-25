import React from 'react';
import {useSelector} from 'react-redux';
import {PIPELINE} from '../../Constants';
import {IState} from '../../Models';
import OverView from './OverView';
import Card from './OverViewCard';
export interface Props {
  navigation: any;
}
const AllVenddorDeals: React.FC<Props> = ({navigation}) => {
  const pipeLineVendorOverview = useSelector(
    (state: IState) => state.pipeline.pipeLineVendorOverview
  );

  /**
   * Functional component used to render flatlist item
   * @param param0
   * @returns
   */
  const renderItem = ({item, index}: any) => {
    return <Card navigation={navigation} tab={2} item={item} index={index} />;
  };
  return (
    <OverView
      renderItem={renderItem}
      tab={PIPELINE.VENDORTAB}
      data={pipeLineVendorOverview}
    />
  );
};
export default AllVenddorDeals;
