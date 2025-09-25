import React from 'react';
import {Text, View} from 'react-native';
import {ShareDocuments} from '../../Components';
import {FONT_SIZE, LISTCONSIGN, LISTSELL, LISTTRADE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

import {StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ROUTE} from '../../Navigation/RouteNames';
import {ELEVATION} from '../../Themes/Helpers';
import StatusListPipline from '../StatusListPipline/List';
export interface Props {
  item?: any;
  selected?: any;
  onPress?: any;
  selectedId?: any;
}
const Status: React.FC<Props> = ({item, selected, onPress, selectedId}) => {
  let id = item?.orderFunnel?.orderFunnelTypeId;
  let LIST = id === 3 ? LISTCONSIGN : LISTTRADE;
  let NEWLIST = id === 2 ? LISTSELL : LIST;

  return (
    <LinearGradient
      colors={[Colors?.primaryLight, Colors?.primaryBgColor]}
      style={styles.container}>
      <View style={styles.middleView}>
        <ShareDocuments item={item} usedIn={ROUTE.PipeLineMemberChat} />
        <View style={styles.list}>
          <StatusListPipline
            list={false}
            selected={selected}
            item={item}
            size={'sm all'}
            onPress={onPress}
          />
        </View>
        <View style={styles.leftView}>
          <Text style={styles.deal}>{NEWLIST[selectedId]?.name}</Text>
        </View>
      </View>
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: responsiveHeight(26),
    width: responsiveWidth(100),
    ...ELEVATION,
  },
  middleView: {
    flex: 1,
    alignItems: 'center',
  },
  list: {
    backgroundColor: Colors.transparent,
    marginRight: responsiveWidth(4),
    marginTop: responsiveHeight(1),
  },
  leftView: {
    flexDirection: 'row',
    width: responsiveWidth(92),
    justifyContent: 'space-between',
  },
  deal: {
    color: Colors?.white,
    marginRight: responsiveWidth(3),
    fontSize: FONT_SIZE.large,
    width: responsiveWidth(90),
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(3),
  },
});
export default Status;
