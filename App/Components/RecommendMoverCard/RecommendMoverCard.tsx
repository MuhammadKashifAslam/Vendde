import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View, Image} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MiddleText} from '../../Components';
import {Star} from '../../Images/SVGIcons/SvgIcons';
import {Fonts, Colors} from '../../Themes';
export interface Props {
  item: any;
  onPress(): void;
  selectedItem: any;
}

const RecommendMuverCard: React.FC<Props> = ({item, onPress, selectedItem}) => {
  return (
    <View>
      <TouchableOpacity
        style={
          selectedItem === item.id
            ? styles.backgroundcolorchange
            : styles.container
        }
        onPress={onPress}>
        <View style={styles.ViewforMover}>
          <View style={styles.ViewOfMoverContentStyle}>
            <View style={styles.contentView}>
              <View>
                <Text style={styles.firstname}>{item.firstname}</Text>
                <Text style={styles.lastname}>{item.lastname}</Text>
                <View style={styles.ratingView}>
                  <Star
                    height={responsiveFontSize(2.8)}
                    width={responsiveFontSize(2.8)}
                    color={'white'}
                  />
                  <View>
                    <MiddleText
                      style={{
                        bottom: responsiveHeight(0.7),
                        marginLeft: responsiveWidth(1),
                      }}
                      isBold
                      size={2.6}
                      text={'4.6'}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.personImageView}>
                <Image
                  style={styles.personImage}
                  source={item.image}
                  resizeMethod={'scale'}
                />
              </View>
            </View>
            <Text style={styles.details}>{item.details}</Text>
            <Text style={styles.details}>{item.join}</Text>
            <Text style={styles.details}>{item.exprience}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.optionsView,
    // backgroundColor:'red',
    alignSelf: 'center',
    width: '90%',
    paddingVertical: '4%',
    borderColor: Colors?.greyText,
    margin: 5,
    borderRadius: 5,
    borderWidth: 0,
  },
  ViewOfMoverContentStyle: {
    paddingHorizontal: 10,
    flex: 1,
  },
  ViewforMover: {
    flex: 1,
  },
  backgroundcolorchange: {
    alignSelf: 'center',
    paddingVertical: '4%',
    width: '90%',
    borderRadius: 5,
    margin: 5,
    borderWidth: 1,
    backgroundColor: '#242033',
    borderColor: Colors.lightYellow,
  },
  contentView: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-between',
  },

  personImage: {
    height: responsiveHeight(12),
    width: responsiveWidth(25),
  },
  firstname: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2.8),
    borderColor: Colors?.lightGrey,
  },
  lastname: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.8),
    borderColor: Colors?.lightGrey,
  },
  details: {
    color: Colors?.lightText,
    fontFamily: Fonts.light,
    flex: 1,
    fontSize: responsiveFontSize(1.5),
  },
  personImageView: {
    height: responsiveFontSize(12),
    width: responsiveFontSize(12),
    borderRadius: responsiveFontSize(12) / 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors?.greyText,
    borderWidth: StyleSheet.hairlineWidth,
  },

  ratingView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
    marginBottom: 10,
  },
});

export default RecommendMuverCard;
