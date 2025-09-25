import React, {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {StatusCard} from '../../Components';
import OverView from '../../Components/MuvologistOverviewTab/OverView';
import {PIPELINE} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';

export interface Props {
  navigation: any;
}
const MuverPipeLine: React.FC<Props> = ({navigation}) => {
  /////////////CONSTANTS/////////
  const dispatch = useDispatch();
  const pipeLineOverView = useSelector(
    (state: IState) => state.pipeline.pipeLineOverView
  );

  /////////////USEEFFECTS/////////
  useEffect(() => {
    getData('LASTCOM', '', '', '');
  }, []);

  /**
   * Function used to get Pipeline data
   * @param type for chronological sorting
   * @param id   for descending or ascending order
   * @param searh search key for searching
   * @param paginationFilter search key for pagination Filter
   */
  const getData = (type = '', id: any, searh = '', paginationFilter: any) => {
    let typen = type;
    typen = typeof type === 'number' ? 'FunnelType' : type;
    //TODO:
    let filter = {
      pageNumber: 1,
      pageSize: 1000,
      searchFilter: {
        endDate: null,
        filterType: PIPELINE.MUVER,
        sortActive: typen,
        sortDirection: id ? id : 'desc',
        startDate: null,
        userType: 0,
        wildSearch: searh,
      },
    };
    dispatch(
      PipeLineActions.pipeLineOverViewRequest(
        paginationFilter || filter,
        paginationFilter
      )
    );
  };

  /**
   * For Rendering FlatList Item
   * @param item
   * @returns
   */
  const renderItem = ({item}: any) => {
    return <StatusCard navigation={navigation} item={item} />;
  };
  /////////////MAIN RENDER/////////
  return (
    <OverView
      renderItem={renderItem}
      tab={PIPELINE.MUVER}
      data={pipeLineOverView}
    />
  );
};
/////////////STYLES/////////

export default MuverPipeLine;
