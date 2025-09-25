// import React    from 'react';
// import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// import {
//   responsiveFontSize,
//   responsiveHeight,
//   responsiveWidth,
// } from 'react-native-responsive-dimensions';
// import {Image, Rating} from '../../Components';
// import {Colors, Fonts} from '../../Themes';
// import {BORDERRADIUS} from '../../Themes/Helpers';

// export const CardComponent = ({
//   onpressed,
//   image,
//   AddtionalOption,
//   title,
//   selectedItem,
//   subtitle,
//   description,
//   onPress,
//   customStyle,
//   subsubTitle,
//   item,
//   textStyle,
//   TitleStyle,
//   onPressHandler,
//   hideDescription,
// }) => {

//   const onPressed = () => {
//     onPress(item);
//   };
//   return (
//     <TouchableOpacity
//       disabled={!onPress}
//       onPress={onPressed}
//       style={styles.container}>
//       <View
//         style={[
//           selectedItem === item?.userId
//             ? styles.pressedStyle
//             : (customStyle && customStyle) || styles.wrapper,
//         ]}>
//         <View style={styles.image_wrapper}>
//           {(item?.firstName && (
//             <Image
//               circular
//               size={responsiveFontSize(12)}
//               source={{uri: item?.imageUrl}}
//             />
//           )) || (
//             <View style={styles.ViewOfDiceRoll}>
//               <item.imageUrl
//                 height={responsiveFontSize(12)}
//                 width={responsiveFontSize(12)}
//                 fill={Colors.white}
//               />
//             </View>
//           )}

//           <View style={styles.text_wrapper}>
//             <Text style={[styles.title, TitleStyle]}>{item?.name}</Text>

//             {item?.firstName && (
//               <Rating
//                 disabled
//                 size={responsiveFontSize(0.7)}
//                 type={'Rate'}
//                 rating={2}
//               />
//             )}

//             <Text style={styles.sub_title}>{item?.province}</Text>
//             <Text style={styles.subsub_title}>{item?.subsubTitle}</Text>
//           </View>
//         </View>

//         {!hideDescription && (
//           <Text style={[styles.description, textStyle]}>
//             {item?.description}
//           </Text>
//         )}

//         {AddtionalOption && (
//           <View>
//             <Text style={styles.MainTextOFprovince}>{item?.text}</Text>
//             <View style={{flexDirection: 'row', justifyContent: 'center'}}>
//               <Text style={styles.MainText}>{item?.joined}</Text>
//               <Text style={styles.MainText}>|</Text>
//               <Text style={styles.MainText}>{item?.licenced}</Text>
//             </View>
//           </View>
//         )}
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   MainText: {
//     marginLeft: responsiveWidth(1),
//     bottom: responsiveHeight(2),
//     color: '#E6E6E6',
//     fontFamily: Fonts.light,
//   },
//   MainTextOFprovince: {
//     marginLeft: responsiveWidth(7),
//     bottom: responsiveHeight(2),
//     color: '#E6E6E6',
//     fontFamily: Fonts.light,
//   },
//   wrapper: {
//     flex: 1,
//     flexDirection: 'column',
//     alignSelf: 'center',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     marginTop: 10,
//     backgroundColor: Colors.optionsView,
//     borderRadius: 5,
//     borderColor: Colors.lightText,
//     paddingVertical: '2%',
//     width: '90%',
//   },
//   pressedStyle: {
//     flex: 1,
//     flexDirection: 'column',
//     alignSelf: 'center',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     marginTop: 10,
//     backgroundColor: '#71629F',
//     borderRadius: 5,
//     borderColor: Colors.lightText,
//     paddingVertical: '6%',
//   },

//   ViewOfDiceRoll: {
//     height: responsiveFontSize(12),
//     width: responsiveFontSize(12),
//     overflow: 'hidden',
//     bottom: responsiveHeight(1),
//   },
//   image_wrapper: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: '5%',
//     marginBottom: '2%',
//     width: '90%',
//     alignSelf: 'center',
//     paddingHorizontal: '5%',
//     ...BORDERRADIUS,
//   },

//   text_wrapper: {
//     flex: 1,
//     marginLeft: responsiveWidth(8),
//     flexDirection: 'column',
//     alignItems: 'flex-start',
//     justifyContent: 'space-between',
//   },
//   title: {
//     color: Colors.white,
//     fontSize: responsiveFontSize(2.5),
//     fontFamily: Fonts.bold,
//   },

//   sub_title: {
//     color: Colors.white,
//     fontSize: responsiveFontSize(1.5),
//     fontFamily: Fonts.bold,
//     marginTop: '1%',
//   },
//   subsub_title: {
//     color: Colors.white,
//     fontSize: responsiveFontSize(1.5),
//     fontFamily: Fonts.bold,
//     marginTop: '1%',
//   },
//   description: {
//     color: '#BABABA',
//     fontSize: 12,
//     textAlign: 'center',
//     paddingHorizontal: responsiveWidth(5),
//     marginTop: '5%',

//     fontFamily: Fonts.light,
//     marginBottom: 20,
//   },
// });

// export default CardComponent;

import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image, Rating} from '..';
import {LinearGradient} from '../../Components';
import {FONT_SIZE, newDateFormat} from '../../Constants';
import {Phone} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {onCall} from '../../Utilities';
export const CardComponent = ({
  onpressed,
  image,
  containerStyle,
  AddtionalOption,
  title,
  selectedItem,
  subtitle,
  description,
  onPress,
  customStyle,
  subsubTitle,
  item,
  textStyle,
  TitleStyle,
  onPressHandler,
  hideDescription,
  hideReview,
  descriptionWithPhone,
}) => {
  const onPressed = () => {
    onPress(item);
  };
  return (
    // <AnimatedComponent>
    <LinearGradient
      style={styles.wrapper}
      firstColor={'rgba(255,255,255,0.03)'}
      lastColor={'rgba(255,255,255,0.03)'}>
      <TouchableOpacity
        disabled={!onPress}
        onPress={onPressed}
        style={[styles.container, containerStyle]}>
        <View style={(customStyle && customStyle) || styles.wrapper}>
          <View
            style={[
              descriptionWithPhone
                ? styles.reverseDesign
                : styles.image_wrapper,
            ]}>
            {(item?.firstName && (
              <Image
                style={styles?.cardImage}
                placeHolderType="User"
                circular
                size={responsiveFontSize(12)}
                source={{uri: item?.imageUrl ? item?.imageUrl : ''}}
              />
            )) || (
              <View style={[styles.ViewOfDiceRoll]}>
                <item.imageUrl
                  height={responsiveFontSize(10)}
                  width={responsiveFontSize(10)}
                  fill={Colors.white}
                />
              </View>
            )}
            <View
              style={[
                styles.text_wrapper,
                descriptionWithPhone ? styles?.muverDetailStyle : null,
              ]}>
              <Text style={[styles.title, TitleStyle]}>{item?.name}</Text>
              {item?.firstName && (
                <Rating
                  disabled
                  size={responsiveFontSize(2.5)}
                  type={'Text'}
                  rating={
                    Math.round(item?.averageRating) ||
                    Math.round(item?.connectedMuverRating) ||
                    item?.rating
                  }
                />
              )}
              {item?.firstName && item?.userAddress && (
                <Text style={styles.sub_title}>
                  {item?.userAddress?.province
                    ? item?.userAddress?.province
                    : 'N/A'}
                </Text>
              )}
              {!hideReview && (
                <Text style={styles.subsub_title}>
                  {(item?.connectedMuverReviewCount > 0 ||
                    item?.myReviewCount > 0) &&
                    `(${
                      item?.connectedMuverReviewCount || item?.myReviewCount
                    } Reviews )`}
                </Text>
              )}
            </View>
          </View>
          {descriptionWithPhone && (
            <View style={styles?.descriptionView}>
              <Text style={styles.mainText}>
                {`Based in ${
                  item?.userAddress?.city ? item?.userAddress?.city : ''
                },${
                  item?.userAddress?.province
                    ? ' ' + item?.userAddress?.province
                    : ''
                } \nJoined Vendde in ${newDateFormat(
                  item?.createdDate
                )} | Licensed to sell since ${newDateFormat(
                  item?.licenseEarnedDate ? item?.licenseEarnedDate : ''
                )}`}
              </Text>
              <TouchableOpacity
                disabled={!item?.cellNumber}
                style={[
                  styles.cardActionButton,
                  !item?.cellNumber && styles?.disablePhone,
                ]}
                onPress={() => onCall(item?.cellNumber || item?.phoneNumber)}>
                <View style={styles.cardActionButtonIcon}>
                  <Phone
                    height={FONT_SIZE.x4Large}
                    width={FONT_SIZE.x4Large}
                    fill={Colors.white}
                  />
                </View>
              </TouchableOpacity>
            </View>
          )}
          {!hideDescription && (
            <Text style={[styles.description, textStyle]}>
              {item?.description}
            </Text>
          )}
          {AddtionalOption && (
            <View>
              <Text style={styles.MainTextOFprovince}>{item?.text}</Text>
              <View style={styles.mainViewOfAddtionalOption}>
                <Text style={styles.MainText}>{item?.joined}</Text>
                <Text style={styles.MainText}>|</Text>
                <Text style={styles.MainText}>{item?.licenced}</Text>
              </View>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </LinearGradient>
    // </AnimatedComponent>
  );
};
const styles = StyleSheet.create({
  MainText: {
    marginLeft: responsiveWidth(1),
    bottom: responsiveFontSize(2),
    color: '#E6E6E6',
    fontFamily: Fonts.light,
  },
  MainTextOFprovince: {
    marginLeft: responsiveWidth(7),
    bottom: responsiveFontSize(2),
    color: '#E6E6E6',
    fontFamily: Fonts.light,
  },
  wrapper: {
    flex: 1,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: responsiveFontSize(1),
    borderRadius: 5,
    borderColor: Colors.lightText,
    width: '95%',
  },
  cardImage: {
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  ViewOfDiceRoll: {},
  image_wrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '5%',
    marginBottom: '2%',
    width: '90%',
    alignSelf: 'center',
    paddingHorizontal: '5%',
    ...BORDERRADIUS,
  },
  reverseDesign: {
    flexDirection: 'row-reverse',
    paddingVertical: '7%',
  },
  text_wrapper: {
    flex: 1,
    marginLeft: responsiveWidth(4),
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    color: Colors.white,
    fontSize: responsiveFontSize(2),
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
  },
  sub_title: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.bold,
    marginLeft: responsiveWidth(2),
  },
  mainViewOfAddtionalOption: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  subsub_title: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.bold,
    marginLeft: responsiveWidth(2),
  },
  description: {
    color: Colors.lightText,
    fontSize: responsiveFontSize(1.6),
    textAlign: 'center',
    paddingHorizontal: responsiveWidth(5),
    marginTop: '5%',
    fontFamily: Fonts.light,
    marginBottom: responsiveFontSize(3),
  },

  pressedStyle: {
    flex: 1,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: responsiveFontSize(5),
    backgroundColor: Colors.primaryButton,

    ...BORDERRADIUS,
    borderColor: Colors.lightText,
    paddingVertical: '6%',
  },
  gradienDiscription: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.6),
    textAlign: 'center',
    paddingHorizontal: responsiveWidth(5),
    marginTop: '5%',
    fontFamily: Fonts.light,
    marginBottom: responsiveFontSize(3),
  },
  mainText: {
    color: Colors?.lightText,
    lineHeight: responsiveFontSize(2.7),
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.small,
    width: responsiveWidth(50),
    marginLeft: responsiveWidth(1),
  },
  cardActionButtonIcon: {
    height: responsiveFontSize(3),
    width: responsiveFontSize(3),
    marginVertical: responsiveFontSize(0.5),
  },
  cardActionButton: {
    paddingHorizontal: '5%',
    paddingVertical: responsiveFontSize(1),
    flex: 0.5,
    height: responsiveFontSize(6),
    alignItems: 'center',
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
  },
  descriptionView: {
    flexDirection: 'row',
    width: responsiveWidth(90),
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: responsiveFontSize(2),
  },
  muverDetailStyle: {
    marginLeft: 0,
  },
  disablePhone: {
    opacity: responsiveFontSize(0.05),
  },
});
export default CardComponent;
