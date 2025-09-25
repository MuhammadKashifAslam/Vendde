import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

import MapView, {Marker} from 'react-native-maps';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MiddleText} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
interface Props {
  data: any;
}

const GoogleMap: React.FC<Props> = ({data}) => {
  const [address, setAddress] = useState(data);
  useEffect(() => {
    setAddress(data);
  }, [data]);

  const getAddress = () => {
    const Address = address?.city ? address?.city : 'Kingston';
    const province = address?.provinceAbrivation
      ? address?.provinceAbrivation
      : address?.province
      ? address?.province
      : 'ON';
    return Address + ',' + province;
  };

  return (
    <View style={styles.container}>
      <MiddleText text="Current Location" style={styles?.currentLocation} />
      <Text style={styles?.addresStyle}>{getAddress()}</Text>
      <View style={styles?.mainView}>
        <MapView
          style={styles.map}
          showsUserLocation={true}
          initialRegion={{
            latitude: address?.latitude ? address?.latitude : 44.2288167,
            longitude: address?.longitude ? address?.longitude : -76.4802976,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
          region={{
            latitude: address?.latitude ? address?.latitude : 44.2288167,
            longitude: address?.longitude ? address?.longitude : -76.4802976,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}>
          <Marker
            coordinate={{
              latitude: address?.latitude ? address?.latitude : 44.2288167,
              longitude: address?.longitude ? address?.longitude : -76.4802976,
            }}
          />
        </MapView>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(94),
    alignSelf: 'center',
  },
  map: {
    position: 'absolute',
    left: 0,
    ...BORDERRADIUSNew,
    right: 0,
    top: 0,
    bottom: 0,
    borderRadius: 7,
  },
  currentLocation: {
    marginVertical: '0%',
    marginTop: responsiveHeight(4),
  },
  addresStyle: {
    alignSelf: 'center',
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts?.bold,
    color: Colors?.white,
    marginBottom: responsiveHeight(2),
  },
  mainView: {
    height: responsiveHeight(30),
    width: responsiveWidth(94),
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: responsiveFontSize(1),
  },
});

const MemodFuncComponent = React.memo(GoogleMap);
export default MemodFuncComponent;
