import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, Image, MainHeader, TextInput} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {Arrow} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';

const DocumentsUpload = ({navigation}: any) => {
  const keyExtractor = (index: any) => index.toString();
  const renderItem = () => {
    return (
      <TouchableOpacity style={styles.cosignView}>
        <Image
          //   style={styles.example}
          size={responsiveFontSize(6)}
          circular
          placeHolderType={'User'}
          loaderType={'ActivityIndicator'}
          source={{uri: 'http://bootstrap.gallery/everest-v3/img/user5.jpg'}}
        />
        <View>
          <Text style={styles.undoText1}>{'\t'}Daniel Babineau</Text>
          <Text style={styles.undoText1}>{'\t'}#000002</Text>
        </View>
        <Text style={[styles.undoText1, {marginLeft: responsiveWidth(10)}]}>
          {'\t\t'}Orleans, Ontario
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <MainHeader
        navigation={navigation}
        hideBell={true}
        type={'Settings'}
        title={'Request Co-Signer'}
        style={styles.header}
      />
      <TextInput
        placeholder={'Search members'}
        placeholderTextColor={Colors.lightText}
        style={styles.input}
        onChangeText={() => {}}
      />
      <View style={styles.heading}>
        <Text style={{color: Colors.white, fontFamily: Fonts.bold}}>Name</Text>
        <Text style={{color: Colors.white, fontFamily: Fonts.bold}}>City</Text>
      </View>
      <ScrollView keyboardShouldPersistTaps={'handled'}>
        <View style={styles.container}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={[1, 2, 3, 4, 5, 6]}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
          />
          <View style={styles.arrowView}>
            <View style={styles.arrow}>
              <Arrow
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
                fill={Colors.white}
              />
            </View>
            <Arrow
              height={FONT_SIZE.x4Large}
              width={FONT_SIZE.x4Large}
              fill={Colors.white}
            />
          </View>
          <Button title={'Send Request'} style={styles.button} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.optionsView,
  },
  header: {
    backgroundColor: Colors.optionsView,
    height: responsiveHeight(10),
    paddingTop: responsiveHeight(2),
  },
  input: {
    borderWidth: 1,
    width: responsiveWidth(90),
    marginTop: responsiveHeight(3),
    alignSelf: 'center',
    borderColor: Colors.primaryBorderColor,
  },
  heading: {
    flexDirection: 'row',
    width: responsiveWidth(70),
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(5),
  },

  arrowView: {
    width: responsiveWidth(30),
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: responsiveHeight(3),
  },
  arrow: {transform: [{rotateZ: '180deg'}]},
  cosignView: {
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    width: responsiveWidth(90),
    flexDirection: 'row',
    alignItems: 'center',
  },

  undoText1: {
    color: Colors.white,
    fontSize: FONT_SIZE.ls,
    fontFamily: Fonts.bold,
    width: responsiveWidth(32),
  },
  undoText2: {
    color: Colors.white,
    fontSize: FONT_SIZE.ls,
    fontFamily: Fonts.bold,
  },
  button: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginBottom: responsiveHeight(6),
    height: responsiveHeight(8.5),
    backgroundColor: Colors.primaryButton,
  },
});

export default DocumentsUpload;
