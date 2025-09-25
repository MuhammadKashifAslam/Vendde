import React from 'react';
import {View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {LISTCONSIGN, LISTSELL, LISTTRADE} from '../../Constants';
import {Colors} from '../../Themes';
import ListItem from './ListSingle';

export interface Status {
  size?: any;
  item?: any;
  onPress?: any;
  list?: any;
  selected?: any;
}
const Status: React.FC<Status> = ({size, item, onPress, selected, list}) => {
  let id = item?.funnelTypeId
    ? item?.funnelTypeId
    : item?.orderFunnel?.orderFunnelTypeId;

  let LIST = id === 2 ? LISTSELL : LISTTRADE;

  return id === 3 ? (
    <View style={{flexDirection: 'row', marginVertical: responsiveHeight(1.4)}}>
      {LISTCONSIGN.map((prop, key) => {
        let id = item?.pipeLineDealStatuses
          ? item?.pipeLineDealStatuses?.garagePipelineStatusId - 1
          : item?.pipeLineDealStatus?.garagePipelineStatusId - 1;
        return (
          <ListItem
            type={'consign'}
            disabled={key <= id && !list ? false : true}
            key={key}
            onPress={onPress}
            id={prop.id}
            title={prop.id}
            size={size}
            textColor={key === selected ? Colors?.golden : Colors?.white}
            color={key <= id ? Colors?.primaryButtonDark : Colors?.optionsView}
          />
        );
      })}
    </View>
  ) : (
    <View style={{flexDirection: 'row', marginVertical: responsiveHeight(1.4)}}>
      {LIST.map((prop, key) => {
        let id = item?.pipeLineDealStatuses
          ? item?.pipeLineDealStatuses?.garagePipelineStatusId - 1
          : item?.pipeLineDealStatus?.garagePipelineStatusId - 1;
        return (
          <ListItem
            type={'sell'}
            disabled={key <= id && !list ? false : true}
            key={key}
            onPress={onPress}
            id={prop.id}
            title={prop.id}
            size={size}
            textColor={key === selected ? Colors?.golden : Colors?.white}
            color={key <= id ? Colors?.primaryButtonDark : Colors?.optionsView}
          />
        );
      })}
    </View>
  );
};

export default Status;
