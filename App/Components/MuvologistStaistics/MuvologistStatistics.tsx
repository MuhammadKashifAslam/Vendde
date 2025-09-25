import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {StatisticsDesign} from '../../Components';
import {VehicleActions} from '../../Constants/ActionNames';
import {
  greenArrowUp,
  Info,
  redArrowUp,
  redDot,
} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';
import Separator from '../Separator/Separator';
interface Props {
  vehicle_Data?: any;
  item?: any;
  from?: any;
  index?: any;
}

const MuvologistStatistics: React.FC<Props> = ({vehicle_Data}) => {
  const dispatch = useDispatch();
  const getMarketPlaceStatistic = useSelector(
    (state: IState) => state.vehicle.getMarketPlaceStatistic
  );

  const [liveMarketData, setLiveMarketData] = useState([
    {
      name: 'activeListings',
      value: 'N/A',
      icon: Info,
      title: 'Active Listings',
    },
    {
      name: 'avgDuration',
      value: 'N/A',
      icon: Info,
      title: 'AVG. Duration',
    },
    {
      name: 'avgListing',
      value: 'N/A',
      icon: Info,
      title: 'AVG. Listing',
    },
    {
      name: 'avgMilage',
      value: 'N/A',
      icon: Info,
      title: 'AVG. Mileage',
    },
  ]);
  const [CompetitiveSupply, setCompetitiveSupply] = useState([
    {
      name: 'mds',
      value: 'N/A',
      title: 'MDS',
    },
    {
      name: 'sold',
      value: 'N/A',
      title: 'Sold (Past 45 Days)',
    },
    {
      name: 'avgSoldPrice',
      value: 'N/A',
      title: 'AVG. Sold (Past 45 Days)',
    },
    {
      name: 'avgSoldKms',
      value: 'N/A',
      title: 'AVG. Sold (Past 45 Days)',
    },
  ]);

  useEffect(() => {
    dispatch(VehicleActions.getMarketPlaceStatisticRequest(vehicle_Data?.vin));
  }, []);

  useEffect(() => {
    if (getMarketPlaceStatistic?.data) {
      Object.keys(getMarketPlaceStatistic?.data).map(function (
        keyName,
        keyIndex
      ) {
        const liveData = liveMarketData.map((item, index) => {
          if (item?.name === keyName) {
            item.value = getMarketPlaceStatistic?.data[keyName]
              ? getMarketPlaceStatistic?.data[keyName]
              : 'N/A';
          }
          return item;
        });
        setLiveMarketData([...liveData]);
        const newCompatative = CompetitiveSupply.map((item, index) => {
          if (item?.name === keyName) {
            item.value = getMarketPlaceStatistic?.data[keyName]
              ? getMarketPlaceStatistic?.data[keyName]
              : 'N/A';
          }
          return item;
        });
        setCompetitiveSupply([...newCompatative]);
      });
    }
  }, [getMarketPlaceStatistic?.data]);

  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item, index}: any) => {
    return <StatisticsDesign item={item} index={index} />;
  };

  const renderItemForCompetitiveSupply = ({item, index}: any) => {
    return <StatisticsDesign item={item} from={'Compatative'} index={index} />;
  };

  return (
    <View style={styles.container}>
      <View style={styles.innerView}>
        <Text style={styles.textHeading}>
          Live Market Data | COMPETITIVE SUPPLY
        </Text>

        <FlatList
          showsHorizontalScrollIndicator={false}
          data={liveMarketData}
          style={styles?.flatList}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          numColumns={2}
        />

        <Separator style={styles?.seperator} />

        <FlatList
          showsHorizontalScrollIndicator={false}
          data={CompetitiveSupply}
          style={styles?.flatlistSecond}
          keyExtractor={keyExtractor}
          renderItem={renderItemForCompetitiveSupply}
          numColumns={2}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.transparent,
    alignItems: 'center',
  },
  innerView: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    paddingBottom: responsiveHeight(10),
  },
  textHeading: {
    color: Colors?.white,
    fontSize: responsiveFontSize(1.8),
    marginTop: responsiveHeight(4),
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  flatList: {
    flex: 1,
  },
  flatlistSecond: {
    flex: 1,
    bottom: responsiveHeight(3),
  },
  seperator: {
    width: responsiveWidth(80),
    backgroundColor: Colors?.white,
    alignSelf: 'center',
    flex: 1,
    marginTop: responsiveHeight(5),
  },
});

export default MuvologistStatistics;
