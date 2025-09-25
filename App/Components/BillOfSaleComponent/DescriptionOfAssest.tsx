import React, {useCallback, useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {AggrementCardHeader, Button} from '..';
import {FONT_SIZE, IOS} from '../../Constants';
// eslint-disable-next-line
import {IvehicleData} from '../../Models/IvehicleData';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  vehicle_Data?: IvehicleData;
  from?: string;
  TradeData?: any;
  isSell?: any;
}

const DescriptionOfAsses: React.FC<Props> = ({
  vehicle_Data,
  from,
  TradeData,
  isSell,
}) => {
  const [lengthMore, setLengthMore] = useState(false);
  const [textShown, setTextShown] = useState(false);
  const [lengthMoreforTrade, setLengthMoreforTrade] = useState(false);
  const [textShownforTrade, setTextShownforTrade] = useState(false);
  const [isListing, setIsListing] = useState(
    isSell === 'sell' || isSell === 'FunnelsBillOfSale'
      ? 'N/A'
      : vehicle_Data?.vehicleStatus && vehicle_Data?.vehicleStatus === 1
      ? 'N/A'
      : 'N/A'
  );

  useEffect(() => {
    if (vehicle_Data) {
      Object.keys(vehicle_Data).map(function (keyName) {
        assest.map((item) => {
          if (item.name === keyName) {
            if (keyName === 'listingId') {
              if (
                vehicle_Data?.vehicleStatus !== 1 &&
                vehicle_Data[keyName] &&
                (isSell !== 'FunnelsBillOfSale' || isSell !== 'sell')
              ) {
                item.value = `L${vehicle_Data[keyName]}`;
              } else {
                item.value = `N/A`;
              }
            } else {
              item.value = vehicle_Data[keyName];
            }
          }
          return item;
        });
      });
    }
    if (TradeData) {
      Object.keys(TradeData).map(function (keyName) {
        tradeList.map((item) => {
          if (item.name === keyName) {
            item.value = TradeData[keyName];
          }

          return item;
        });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [assest, setAssest] = useState([
    {
      name: 'listingId',
      text: 'Listing No.',
      value: isListing,
    },
    {
      name: 'year',
      text: 'Year',
      value: '2019',
    },
    {
      name: 'makeName',
      text: 'Make',
      value: 'Ford',
    },
    {
      name: 'modelName',
      text: 'Model',
      value: 'EcoSport',
    },
    {
      name: 'bodyType',
      text: 'Style',
      value: 'Coupe',
    },
    {
      name: 'exteriorColor',
      text: 'Colour',
      value: 'Red',
    },
    {
      name: 'vin',
      text: 'V.I.N.',
      value: 'VISMS998098NJJ',
    },
    {
      name: 'milage',
      text: 'Vehicle Odometer',
      value: 'Odometer',
    },
    {
      name: 'declarations',
      text: 'Disclosures',
      value: 'Disclosures',
    },
  ]);
  const [tradeList, setTradeList] = useState([
    {
      name: 'listingId',
      text: 'Listing No.',
      value: 'N/A',
    },
    {
      name: 'year',
      text: 'Year',
      value: '2019',
    },
    {
      name: 'makeName',
      text: 'Make',
      value: 'Ford',
    },
    {
      name: 'modelName',
      text: 'Model',
      value: 'EcoSport',
    },
    {
      name: 'bodyType',
      text: 'Style',
      value: 'Coupe',
    },
    {
      name: 'exteriorColor',
      text: 'Colour',
      value: 'Red',
    },
    {
      name: 'vin',
      text: 'V.I.N.',
      value: 'VISMS998098NJJ',
    },
    {
      name: 'milage',
      text: 'Vehicle Odometer',
      value: 'Odometer',
    },
    {
      name: 'declarations',
      text: 'Disclosures',
      value: 'Disclosures',
    },
  ]);
  const onTextLayout = useCallback((e) => {
    setLengthMore(e.nativeEvent.lines.length > 2); //to check the text is more than 4 lines or not
  }, []);

  const onTextLayoutForTrade = useCallback((e) => {
    setLengthMoreforTrade(e.nativeEvent.lines.length > 2); //to check the text is more than 4 lines or not
  }, []);
  const onShowMorePress = () => {
    setTextShown(!textShown);
  };

  const onShowMorePressTrade = () => {
    setTextShownforTrade(!textShownforTrade);
  };
  const DescriptionOfAssets = () => {
    return assest.map((item) => {
      return (
        <View>
          <View style={[styles?.checkboxView, styles?.aggrementView]}>
            <Text style={styles?.textStyle}>{item?.text}</Text>
            <Text
              style={[
                styles?.valueStyle,
                item?.name !== 'vin' && styles?.textAlign,
              ]}
              onTextLayout={onTextLayout}
              numberOfLines={textShown ? undefined : IOS ? 3 : 2}>
              {item?.value
                ? item?.name === 'milage'
                  ? getCommaSeparatedValue(item?.value) +
                    ' ' +
                    vehicle_Data?.milageUnit
                  : item?.value
                : 'N/A'}
            </Text>
          </View>
          {item?.name === 'declarations' && lengthMore && (
            <Button
              style={[styles.cardViewProfileButton]}
              onPress={onShowMorePress}
              titleStyle={styles.cardViewProfileButtonText}
              title={[textShown ? '...Read less' : '...Read more']}
            />
          )}
        </View>
      );
    });
  };
  const TradeList = () => {
    return tradeList.map((item: any) => {
      return (
        <View>
          <View style={[styles?.checkboxView, styles?.aggrementView]}>
            <Text style={styles?.textStyle}>{item?.text}</Text>
            <Text
              style={[
                styles?.valueStyle,
                item?.name !== 'vin' && styles?.textAlign,
              ]}
              onTextLayout={onTextLayoutForTrade}
              numberOfLines={textShownforTrade ? undefined : IOS ? 3 : 2}>
              {item?.value
                ? item?.name === 'milage'
                  ? getCommaSeparatedValue(item?.value) +
                    ' ' +
                    vehicle_Data?.milageUnit
                  : item?.value
                : 'N/A'}
            </Text>
          </View>
          {item?.name === 'declarations' && lengthMoreforTrade && (
            <Button
              style={[styles.cardViewProfileButton]}
              onPress={onShowMorePressTrade}
              titleStyle={styles.cardViewProfileButtonText}
              title={[textShownforTrade ? '...Read less' : '...Read more']}
            />
          )}
        </View>
      );
    });
  };

  return (
    <View style={styles.mainView}>
      <AggrementCardHeader
        title={`Description of asset${from === 'Trade' ? '(s)' : ''}`}
        headerStyle={styles?.headerStyle}
        titleStyle={styles.titleStyle}
      />

      <View style={styles?.assestViewStyle}>
        {from === 'Trade' && <Text style={styles?.purchaseText}>Purchase</Text>}
        {DescriptionOfAssets()}
        {from === 'Trade' && TradeData ? (
          <Text style={[styles?.purchaseText, styles?.tradeList]}>Trade</Text>
        ) : null}
        {from === 'Trade' && TradeData ? TradeList() : null}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: responsiveHeight(2),
    ...BORDERRADIUSNew,
    marginTop: responsiveHeight(1),
    flex: 1,
  },

  headerStyle: {
    flex: 0,
  },
  commentStyleChange: {
    backgroundColor: Colors?.transparent,
    marginLeft: 0,
  },

  cardViewProfileButtonText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.6),
    bottom: responsiveHeight(1),
    borderBottomWidth: responsiveFontSize(0.15),
    borderBottomColor: Colors.white,
    textTransform: 'none',
  },
  titleStyle: {},
  cardViewProfileButton: {
    width: responsiveWidth(40),
    marginLeft: responsiveWidth(22),
    backgroundColor: Colors?.transparent,
    alignSelf: 'center',
    height: responsiveHeight(5),
  },
  message: {
    color: Colors.lightText,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.6),
    width: responsiveWidth(80),
    marginTop: responsiveHeight(1),
    marginLeft: -responsiveWidth(17),
  },
  checkboxView: {
    flexDirection: 'row',
    marginTop: responsiveHeight(0.7),
  },
  textAlign: {
    textTransform: 'capitalize',
  },
  aggrementView: {
    justifyContent: 'space-between',
    width: '90%',
    alignSelf: 'center',
  },
  textStyle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
  },
  assestViewStyle: {
    paddingVertical: responsiveHeight(4),
  },

  valueStyle: {
    color: Colors?.halfWhite,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(40),
    alignSelf: 'flex-end',
    textAlign: 'right',
  },
  purchaseText: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    color: Colors?.white,
    marginLeft: responsiveWidth(4),
    bottom: responsiveHeight(1),
    textTransform: 'uppercase',
  },
  tradeList: {
    bottom: responsiveHeight(1),
    marginTop: responsiveHeight(8),
  },
});

export default DescriptionOfAsses;
