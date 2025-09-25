import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {Image} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
import {Bell, BellWhite} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import StatusListPipline from '../StatusListPipline/List';
export interface Card {
  item?: any;
  index?: any;
  navigation?: any;
  tab?: any;
}
const Card: React.FC<Card> = ({item, index, navigation, tab}) => {
  let Icon = item?.notification ? Bell : BellWhite;
  const dispatch = useDispatch();

  const getType = () => {
    return tab === 2 ? 'venddor' : tab === 1 ? 'pool' : 'member';
  };
  const onPress = () => {
    let myMember = {
      userId: item?.userId,
      firstName: item?.name,
      lastName: '',
      imageUrl: item?.profilePicture,
      email: item?.email,
      type: getType(),
      ...item,
    };
    dispatch(PipeLineActions.setSelectedPipelineMember(myMember));
    dispatch(PipeLineActions.setSelectedIndex(0));
    dispatch(PipeLineActions.setSelectedIndexInprocess(0));
    dispatch(PipeLineActions.setSelectedMemberPipelineRequest(myMember));
    navigation.navigate(ROUTE.MUVERPIPELINEGARAGE, {
      type: getType(),
    });
  };

  return (
    <TouchableOpacity style={styles.middleView} onPress={onPress}>
      <View style={styles.muvlogistChat}>
        {item?.muverProfilePicture ? (
          <Image
            loaderType={'None'}
            placeHolderType={'User'}
            source={{uri: item?.muverProfilePicture}}
            style={styles.image}
          />
        ) : null}
        <Image
          loaderType={'None'}
          placeHolderType={'User'}
          source={{
            uri: item?.profilePicture,
          }}
          style={[styles.image, styles.secondImage]}
        />
      </View>
      <View style={styles.innerView}>
        <Text style={styles.name}>{item?.name}</Text>
        <Icon
          style={styles.bellView}
          height={responsiveFontSize(2)}
          width={responsiveFontSize(2)}
        />
      </View>
      <StatusListPipline list={true} item={item} />
    </TouchableOpacity>
  );
};

export default Card;

const styles = StyleSheet.create({
  bellView: {
    marginTop: responsiveHeight(1.5),
  },
  muvlogistChat: {
    width: responsiveWidth(15),
    marginTop: responsiveHeight(1),
    margin: responsiveHeight(0.5),
    flexDirection: 'row',
  },
  middleView: {
    flex: 1,
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(1.5),
    justifyContent: 'center',
    borderBottomWidth: 1,
  },
  innerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginRight: responsiveWidth(3),
    marginVertical: responsiveHeight(1),
  },
  name: {
    color: Colors?.white,
    marginRight: responsiveWidth(3),
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(1.2),
  },
  image: {
    width: responsiveFontSize(5),
    height: responsiveFontSize(5),
    borderRadius: responsiveFontSize(4),
    borderWidth: 1.5,
    borderColor: Colors?.greyText,
    backgroundColor: Colors?.greyText,
  },
  secondImage: {
    borderColor: Colors?.lightYellow,
    marginLeft: responsiveWidth(-1),
  },
});
