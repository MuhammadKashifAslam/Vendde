import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Image} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {Star} from '../../Images/SVGIcons/SvgIcons';
import {Fonts, Colors} from '../../Themes';
import {BORDERRADIUS, ROW} from '../../Themes/Helpers';

export interface Props {
  item: any;
  onPress(): void;
}

const MuverCard: React.FC<Props> = ({item, onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.personImageView}>
        <Image
          style={styles.personImage}
          placeHolderType={'User'}
          source={{uri: item.imageUrl}}
        />
      </View>

      <Text style={styles.name}>{item.firstName + ' ' + item.lastName}</Text>
      <View style={{...ROW}}>
        {new Array(5).fill(0).map((item, index) => {
          return (
            <Star
              height={FONT_SIZE.large}
              width={FONT_SIZE.large}
              color={Colors.lightYellow}
            />
          );
        })}
      </View>
      <Text style={styles.details}>(14 reviews)</Text>
      <Text style={styles.details}>
        {' '}
        {item.userAddresses && item.userAddresses[0]
          ? item.userAddresses[0].city + ' ' + item.userAddresses[0].province
          : 'N/A'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '48%',
    backgroundColor: Colors?.skeletonHighlight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '5%',
    margin: '1%',
    borderTopWidth: responsiveFontSize(0.3),
    borderColor: Colors.lightYellow,
    ...BORDERRADIUS,
  },
  personImageView: {
    height: responsiveFontSize(10),
    width: responsiveFontSize(10),
    borderRadius: responsiveFontSize(10) / 2,
    overflow: 'hidden',
  },
  personImage: {
    height: '100%',
    width: '100%',
  },
  name: {
    color: 'white',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
    marginBottom: '2%',
  },
  details: {
    color: 'white',
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.7),
    textAlign: 'center',
  },
});

export default MuverCard;
