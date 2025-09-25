import React from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Loader, Image} from '../../../../Components';
import {Colors} from '../../../../Themes';

const Fuel = ({list, setlist, onSelect, row, Loading}) => {
  const keyExtractor = (item, index) => index.toString();
  const renderTrainItem = ({item}) => {
    return (
      <View>
        {row === 'COPY OF OWNERSHIP' && item.attachmentType === 2 ? (
          Loading ? (
            <Loader loading={Loading} />
          ) : (
            <View>
              <View style={styles.imageWrapper}>
                <FastImage
                  placeHolderType={'Car'}
                  style={styles.image}
                  resizeMode={FastImage.resizeMode.cover}
                  // resizeMode={'stretch'}
                  source={
                    item?.imagePath
                      ? {
                          uri: item?.imagePath
                            ? item?.imagePath
                            : item?.garageImages
                            ? item?.garageImages[0]?.path
                            : 'asd',
                          priority: FastImage.priority.high,
                        }
                      : item.placeHolder
                  }
                />
              </View>
              {/* <View style={{flexDirection: 'row'}}>
              <Text style={styles.button}>{item.documentName}</Text>
              <Text style={styles.button}> open</Text>
            </View> */}
              <TouchableOpacity style={{alignItems: 'flex-end'}}>
                <Text style={{color: Colors.white}}>+ upload</Text>
              </TouchableOpacity>
            </View>
          )
        ) : row === 'PROOF OF INSURANCE' && item.attachmentType === 3 ? (
          Loading ? (
            <Loader loading={Loading} />
          ) : (
            <View>
              <View style={styles.imageWrapper}>
                <Image
                  placeHolderType={'Car'}
                  style={styles.image}
                  resizeMethod={'scale'}
                  resizeMode={'stretch'}
                  source={
                    item?.imagePath
                      ? {
                          uri: item?.imagePath
                            ? item?.imagePath
                            : item?.garageImages
                            ? item?.garageImages[0]?.path
                            : 'asd',
                        }
                      : item.placeHolder
                  }
                />
              </View>
              <TouchableOpacity style={{alignItems: 'flex-end'}}>
                <Text style={{color: Colors.white}}>+ upload</Text>
              </TouchableOpacity>
            </View>
          )
        ) : row === 'LIEN PAYOUT' && item.attachmentType === 4 ? (
          Loading ? (
            <Loader loading={Loading} />
          ) : (
            <View>
              <View style={styles.imageWrapper}>
                <Image
                  placeHolderType={'Car'}
                  style={styles.image}
                  resizeMethod={'scale'}
                  resizeMode={'stretch'}
                  source={
                    item?.imagePath
                      ? {
                          uri: item?.imagePath
                            ? item?.imagePath
                            : item?.garageImages
                            ? item?.garageImages[0]?.path
                            : 'asd',
                        }
                      : item.placeHolder
                  }
                />
              </View>
              <TouchableOpacity style={{alignItems: 'flex-end'}}>
                <Text style={{color: Colors.white}}>+ upload</Text>
              </TouchableOpacity>
            </View>
          )
        ) : row === 'DRIVER’S LICENCE' && item.attachmentType === 1 ? (
          Loading ? (
            <Loader loading={Loading} />
          ) : (
            <View>
              <View style={styles.imageWrapper}>
                <Image
                  placeHolderType={'Car'}
                  style={styles.image}
                  resizeMethod={'scale'}
                  source={
                    item?.imagePath
                      ? {
                          uri: item?.imagePath
                            ? item?.imagePath
                            : item?.garageImages
                            ? item?.garageImages[0]?.path
                            : 'asd',
                        }
                      : item.placeHolder
                  }
                />
              </View>
              <TouchableOpacity
                style={{alignItems: 'flex-end'}}
                // onPress={() => navigation.navigate(ROUTE.DOCUMENTSUPLOAD)}
              >
                <Text style={{color: Colors.white}}>+ upload</Text>
              </TouchableOpacity>
            </View>
          )
        ) : null}
      </View>
      // )
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={list}
        keyExtractor={keyExtractor}
        renderItem={renderTrainItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    padding: '5%',
    paddingHorizontal: '5%',
  },
  imageWrapper: {
    borderColor: Colors.greyText,
    borderWidth: 1,
  },

  columnWrapperStyle: {flex: 1},
  button: {
    width: '60%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    color: 'white',
  },
  image: {width: responsiveWidth(89.5), height: responsiveHeight(25)},
});

export default Fuel;
