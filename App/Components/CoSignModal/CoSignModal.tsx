import React, {useState} from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {FONT_SIZE} from '../../Constants';
import {Cross} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

import {Button, Image, Modal} from '..';

export default function Essential(props: any) {
  const {visible, onPress} = props;
  const [pending, setPending] = useState(true);
  const keyExtractor = (index: any) => index.toString();

  const [list, setList] = useState([
    {name: 'Rating', value: '4.5'},
    {name: 'Phone Number', value: '613-532-2223'},
    {name: 'Email', value: 'c.carson@seahawks.com'},
    {
      name: 'Address',
      value: '72 Ground Game Lane,  Vancouver, BC L4H6D9, Canada  ',
    },
    {name: 'D.O.B', value: '08/10/1993'},
    {name: 'Member Since', value: '06/14/2020'},
    {name: 'DL #', value: 'XXXXX-XXXXX-XXXXX'},
    {name: 'SIN', value: 'XXXXX-XXXXX-XXXXX'},
    {name: 'Gender', value: 'Male'},
    {name: 'Language', value: 'English'},
    {name: 'Occupation ', value: 'Athlete'},
    {name: 'Never Contact', value: '7PM to 9AM'},
    {name: 'Account Status', value: 'Active'},
    {name: 'Account Type ', value: 'Member'},
    {name: 'Last Active', value: '10 Minutes'},
    {name: 'Account #', value: 'ID 00003'},
  ]);
  // const onPressDeliveryOpen = (i) => {
  //   let data = deliveryList;
  //   data[i - 1].open = !data[i - 1].open;
  //   setDeliveryList(data);
  //   setopen(!open);
  // };

  const renderTrainItem = ({item}: any) => {
    return (
      <View style={styles.row}>
        <Text style={styles.heading}>{item.name}</Text>
        <Text style={styles.value}>{item.value}</Text>
      </View>
    );
  };

  return (
    <Modal closeModal={onPress} visible={visible}>
      <ScrollView
        style={{marginTop: responsiveHeight(20)}}
        keyboardShouldPersistTaps={'handled'}>
        <LinearGradient
          colors={['#403F3F', '#796666', '#403F3F']}
          style={styles.container}>
          <TouchableOpacity style={styles.cross} onPress={onPress}>
            <Cross
              height={responsiveFontSize(3)}
              width={responsiveFontSize(3)}
              fill={Colors.white}
            />
          </TouchableOpacity>
          <Image
            circular
            size={responsiveFontSize(20)}
            placeHolderType={'User'}
            loaderType={'ActivityIndicator'}
            source={{uri: 'http://bootstrap.gallery/everest-v3/img/user5.jpg'}}
          />
          <Text style={styles.name}>CHASE CLAYPOOL</Text>
          {pending ? (
            <>
              <View style={styles.row}>
                <Text style={styles.heading}>Address</Text>
                <Text style={styles.value}>Vancouver, BC</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.heading}>Account #</Text>
                <Text style={styles.value}>ID 00003</Text>
              </View>
            </>
          ) : (
            <FlatList
              data={list}
              keyExtractor={keyExtractor}
              renderItem={renderTrainItem}
            />
          )}
          {pending ? (
            <Button title={'PENDING SUBMISSION'} style={styles.btn} />
          ) : (
            <Button
              title={'APPROVE CO-SIGN'}
              style={[styles.btn, {backgroundColor: Colors.secondaryLight}]}
            />
          )}
        </LinearGradient>
      </ScrollView>
    </Modal>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    ...BORDERRADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsiveHeight(3),
    alignSelf: 'center',
    maxHeight: responsiveHeight(90),
    width: responsiveWidth(90),
   
  },
  cross: {
    position: 'absolute',
    zIndex: 1,
    padding: responsiveWidth(3),
    left: responsiveWidth(0),
    top: responsiveWidth(0),
  },
  btn: {
    paddingHorizontal: responsiveWidth(20),
    height: responsiveHeight(8.5),
    marginTop: responsiveHeight(3),
    backgroundColor: Colors.lightOrange,
  },
  name: {
    fontSize: FONT_SIZE.x2Large,
    fontFamily: Fonts.bold,
    marginVertical: responsiveHeight(3),
    color: Colors.white,
  },
  row: {
    flexDirection: 'row',
    width: responsiveWidth(75),
  },
  heading: {
    fontSize: FONT_SIZE.ls,
    width: responsiveWidth(25),
    marginVertical: responsiveHeight(1),
    color: Colors.white,
  },
  value: {
    fontSize: FONT_SIZE.ls,
    width: responsiveWidth(35),
    lineHeight: responsiveHeight(3),
    marginVertical: responsiveHeight(1),
    fontFamily: Fonts.bold,
    color: Colors.white,
  },
});
