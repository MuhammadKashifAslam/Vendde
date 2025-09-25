import React, {useCallback, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image} from '../../Components';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {GreenTick, ReLoad} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  item?: any;
  onPress(item, id): void;
  from?: any;
  type?: any;
}

const LessonVideoCard: React.FC<Props> = ({item, onPress, from, type}) => {
  const [showMore, setshowMore] = useState(false);
  const [textShown, setTextShown] = useState(false);
  const onPressToNext = (id) => {
    onPress(item?.id, id);
  };
  const onShowMorePress = () => {
    setTextShown(!textShown);
  };
  const onTextLayout = useCallback((e) => {
    setshowMore(e.nativeEvent.lines.length >= 2); //to check the text is more than 2 lines or not
  }, []);

  return (
    // <AnimatedComponent>
    <View
      style={[
        from === 'playVideo' ? styles?.playVideoContainer : styles.container,
      ]}>
      {type === 'Previous' ? (
        <TouchableOpacity
          style={styles?.viewOfUndo}
          onPress={() => onPressToNext(item)}>
          <ReLoad
            height={FONT_SIZE.x2Large}
            width={FONT_SIZE.x2Large}
            fill={Colors.white}
          />
        </TouchableOpacity>
      ) : null}
      <TouchableOpacity
        style={[
          from === 'playVideo' ? styles?.playVideoStyle : styles?.videoCard,
        ]}
        onPress={() => onPressToNext(item)}>
        <View
          style={
            from === 'playVideo' ? styles?.playVideoView : styles?.mainView
          }>
          <View
            style={[
              from === 'playVideo'
                ? styles?.rightView
                : styles?.viewOfDescription,
            ]}>
            <Text
              style={[
                from === 'playVideo' ? styles?.title : styles?.textStyle,
              ]}>
              {item?.name}
            </Text>
            {from !== 'playVideo' ? (
              <View>
                <Text
                  onTextLayout={onTextLayout}
                  numberOfLines={textShown ? 0 : 2}
                  style={[styles?.desStyle]}>
                  {item?.description ? item?.description : ''}
                </Text>
                {showMore ? (
                  <TouchableOpacity
                    style={styles.viewOfShowMore}
                    onPress={onShowMorePress}>
                    <Text style={styles.dotSyle}>...</Text>
                    <Text style={styles.cardViewProfileButton}>
                      {[textShown ? 'read less' : 'read more']}
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            ) : null}
          </View>

          <Image
            resizeMode={'stretch'}
            style={[
              from === 'playVideo' ? styles?.watchAgainIcon : styles.logoIcon,
            ]}
            source={{
              uri: item?.lessonThumbnail ? item?.lessonThumbnail : '',
            }}
          />
        </View>

        {from !== 'playVideo' ? (
          <View style={styles?.viewOfIsTick}>
            <Text style={styles?.durationStyle}>{item?.lessonDuration}</Text>
            {item?.isLessonCompletedForThisUser ? (
              <View style={styles?.linearStyle}>
                <GreenTick height={ICON_SIZE?.s} width={ICON_SIZE?.s} />
              </View>
            ) : null}
          </View>
        ) : null}
      </TouchableOpacity>
    </View>
    // </AnimatedComponent>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: responsiveFontSize(1.5),
    bottom: responsiveFontSize(1),
  },

  viewOfShowMore: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: responsiveFontSize(1),
    flex: 1,
    bottom: responsiveFontSize(0.5),
    padding: responsiveFontSize(0.5),
  },
  videoCard: {
    backgroundColor: Colors?.newUnselectedColor,
    width: '95%',
    alignSelf: 'center',
    marginTop: responsiveFontSize(1.8),
  },
  textStyle: {
    color: Colors?.white,
    fontWeight: 'bold',
    width: '90%',
    fontSize: FONT_SIZE.medium,
  },
  logoIcon: {
    height: responsiveFontSize(13),
    width: responsiveFontSize(19),
    marginRight: responsiveWidth(0.6),
    marginTop: responsiveFontSize(0.3),
  },

  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  playVideoView: {
    flexDirection: 'row-reverse',
  },
  viewOfDescription: {
    marginLeft: responsiveWidth(3),
    marginTop: responsiveFontSize(2),
    width: responsiveWidth(52),
  },
  cardViewProfileButton: {
    fontSize: FONT_SIZE.medium,
    alignItems: 'flex-start',
    color: Colors?.white,
    textTransform: 'lowercase',
    borderBottomWidth: responsiveFontSize(0.1),
    borderBottomColor: Colors.white,
    height: responsiveFontSize(2.5),
    fontWeight: 'bold',
  },
  desStyle: {
    color: Colors?.halfWhite,
    width: responsiveWidth(50),
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveFontSize(2.3),
    marginTop: responsiveFontSize(1),
  },
  durationStyle: {
    marginLeft: responsiveWidth(3),
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    width: '50%',
    height: responsiveFontSize(5),
    textAlignVertical: 'center',
  },
  dotSyle: {
    color: Colors.white,
    paddingRight: responsiveWidth(0.3),
    // bottom: responsiveFontSize(0.2),
    fontSize: FONT_SIZE.medium,
  },
  viewOfIsTick: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  linearStyle: {
    width: responsiveWidth(39),
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: responsiveWidth(5),
    height: responsiveFontSize(5),
  },
  playVideoStyle: {
    height: responsiveFontSize(10),
    flexDirection: 'row',
    borderColor: Colors?.optionsView,
  },
  viewOfUndo: {
    zIndex: 2,
    position: 'absolute',
    alignSelf: 'flex-start',
    alignItems: 'center',
    marginTop: responsiveFontSize(4),
    width: responsiveWidth(32),
  },
  title: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    width: responsiveWidth(67),
    justifyContent: 'center',
    paddingLeft: responsiveWidth(3),
  },
  watchAgainIcon: {
    height: '100%',
    width: responsiveFontSize(16),
    overflow: 'hidden',
  },
  rightView: {
    backgroundColor: Colors?.newUnselectedColor,
    justifyContent: 'center',
  },
  playVideoContainer: {
    marginTop: responsiveFontSize(0.2),
  },
});

export default LessonVideoCard;
