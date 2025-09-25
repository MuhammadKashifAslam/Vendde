import {cloneDeep} from '../../Utilities';
import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {CardComponent, Header, Loader, MiddleText} from '../../Components';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import {Valuation_Start_List} from '../../Constants/MetaData';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
// eslint-disable-next-line
import {IState} from '../../Models';
import {FONT_SIZE} from '../../Constants';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
export const ValueStartScreen = ({navigation}: any) => {
  const dispatch = useDispatch();

  const connectedMuver = useSelector(
    (state: IState) => state?.user?.user?.connectedMuver
  );

  const LetsRollMuver = useSelector(
    (state: IState) => state?.vehicle?.LetsRollMuver
  );
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItem, setselectedItem] = useState('');
  const [muverList, setmuverList] = useState(Valuation_Start_List);

  const goNext = (item: any) => {
    if (item?.firstName) {
      setselectedItem(item?.firstName);

      dispatch(FunnelActions.setFunnelMuver(item));

      setTimeout(() => {
        navigation.navigate(ROUTE.VehicleModal, {
          screen: ROUTE.GetValuationsValue,
        });
      }, 1);
    } else if (item?.id === 2) {
      setselectedItem(item?.id);
      dispatch(VehicleActions.LetsRollMuverRequest());
    } else if (item?.id === 3) {
      setselectedItem(' ');
      let newData = {
        IGT: true,
      };
      dispatch(FunnelActions.setIGotThisRedux(newData));
      dispatch(FunnelActions.setFunnelMuver({}));
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.GetValuationsValue,
      });
    }
  };

  const keyExtractor = (index: any) => index.toString();

  const renderItem = ({item}: any) => {
    return (
      <CardComponent
        item={item}
        onPress={goNext}
        containerStyle={styles.containerStyle}
        textStyle={styles.descriptionStyle}
        selectedItem={selectedItem}
        TitleStyle={styles.titleStyle}
        hideReview
      />
    );
  };
  useEffect(() => {
    dispatch(FunnelActions.setFunnelMuver({}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (connectedMuver) {
      let venddor = cloneDeep(connectedMuver);
      venddor.description =
        'Notify my Venddor that I am in need of their assistance.';

      venddor.name = connectedMuver?.firstName + ' ' + connectedMuver?.lastName;
      let newList;
      if (muverList) {
        newList = [muverList[1]];
      }
      let list = [venddor, ...newList];
      setmuverList(list);
    }
    setTimeout(() => {
      setIsLoading(false);
    }, 100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectedMuver]);

  return (
    <View style={styles.container}>
      <Loader fullScreen loading={LetsRollMuver?.loading || isLoading} />
      <Header
        title="Connect with a Venddor"
        onBackPress={navigation?.goBack}
        style={styles?.headerColor}
        titleStyle={styles?.titleStyleHeader}
      />

      <FlatList
        style={styles?.flatlistStyle}
        showsVerticalScrollIndicator={false}
        data={muverList}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },

  selectPreferedAddress: {
    bottom: responsiveWidth(2),
  },
  containerStyle: {
    height: responsiveFontSize(30),
    ...BORDERRADIUSNew,
  },

  descriptionStyle: {
    paddingHorizontal: responsiveWidth(6),
    bottom: responsiveHeight(2),
  },
  titleStyle: {
    marginLeft: responsiveWidth(1),
  },
  headerColor: {
    backgroundColor: Colors.primary,
  },
  titleStyleHeader: {
    fontSize: FONT_SIZE?.large,
    textTransform: 'none',
  },
  flatlistStyle: {
    marginTop: responsiveHeight(6),
  },
});
