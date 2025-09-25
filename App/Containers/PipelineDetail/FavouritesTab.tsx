import React, {useEffect, useState} from 'react';
import {FlatList, RefreshControl, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Loader} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../Constants/EmptyListMessages';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {MyCarsListCard} from '../MyCars';

const FavouriteVehicles = ({}) => {
  /////////////CONSTANTS/////////
  const dispatch = useDispatch();
  const userId = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember?.userId
  );
  const name = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember?.name
  );

  const getFavouriteGarages = useSelector(
    (state: IState) => state?.pipeline?.getFavouriteGarages
  );
  const [refresh, setRefresh] = useState(false);

  /////////////USEEFFECTS/////////
  useEffect(() => {
    getData();
  }, []);
  /////////////FUNCTIONS/////////

  /**
   * Function used to get favourite cars
   */
  const getData = () => {
    dispatch(PipeLineActions.getFavouriteGaragesRequest(userId));
  };

  /**
   * Function used for pull to refresh in flatlist
   */
  const onRefresh = () => {
    setRefresh(true);
    getData();
  };

  /////////////Render flatlist item/////////
  const renderItem = ({item, index}) => {
    return <MyCarsListCard type={ROUTE.MUVERPIPELINE} item={item} />;
  };
  const renderEmpty = ({}) => {
    return (
      <View style={styles.emptyView}>
        <Text style={styles.empty}>{name} </Text>
        <Text style={[styles.empty, {textTransform: 'lowercase'}]}>
          {EMPTY_List_MESSAGE?.EMPTY_PIPELINE_FAV?.details}
        </Text>
      </View>
    );
  };
  const keyExtractor = (index: any) => index.toString();
  /////////////MAIN RENDER/////////
  return !getFavouriteGarages?.loading || refresh ? (
    <FlatList
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={
        getFavouriteGarages?.data &&
        getFavouriteGarages?.data?.garageItems?.length
          ? LISTPADDINGBOTTOM
          : styles.contentContainer
      }
      refreshControl={
        <RefreshControl
          tintColor={Colors.white}
          colors={[Colors.white]}
          progressBackgroundColor={Colors.tabBarColor}
          refreshing={getFavouriteGarages?.loading}
          onRefresh={onRefresh}
        />
      }
      data={getFavouriteGarages?.data?.garageItems}
      ListEmptyComponent={renderEmpty}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
    />
  ) : (
    <Loader style={styles.loader} loading={true} />
  );
};
/////////////STYLES/////////
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBgColor,
  },
  contentContainer: {
    paddingHorizontal: '5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    textTransform: 'capitalize',
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    textAlign: 'center',
    alignSelf: 'center',
  },
  emptyView: {
    backgroundColor: Colors.primaryBgColor,
    marginTop: responsiveHeight(25),
    padding: responsiveWidth(3),

    alignSelf: 'center',
    flexDirection: 'row',
  },
  heading: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
    marginTop: responsiveHeight(4),
  },
  description: {
    color: Colors.white,
    lineHeight: responsiveHeight(3),
    marginTop: responsiveHeight(4),
  },
  loader: {
    backgroundColor: Colors.primaryBgColor,
  },
});

export default FavouriteVehicles;
