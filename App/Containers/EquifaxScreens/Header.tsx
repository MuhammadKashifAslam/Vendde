import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Header} from '../../Components';
import {FONT_SIZE, IOS, navigation} from '../../Constants';
import {EquiFax} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import colors from '../../Themes/Colors';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {ROUTE} from '../../Navigation/RouteNames';
export interface Props {
  title?: any;
  subTitle?: any;
  type?: String;
  progress?: number;
}
const _Header: React.FC<Props> = ({title, type, progress, subTitle}) => {
  return (
    <>
      <Header
        {...(IOS ? {translucent: false} : null)}
        Icon={EquiFax}
        titleStyle={styles.titleStyle}
        style={styles.headerEquifax}
        type="Setting_Header"
        onBackPress={() =>
          progress === ROUTE.LASTSCREEN
            ? navigation.navigate(ROUTE.MARKETPLACE)
            : navigation.goBack()
        }
        title={title}
      />
      {type && (
        <>
          <View style={styles.innerView}>
            {type !== 'step1' && (
              <View style={styles.title}>
                <Text style={styles.type}>{type}</Text>
              </View>
            )}
            <Text style={styles.subtitles}>
              {subTitle ? subTitle : 'Address'}
            </Text>
          </View>
          {progress ? (
            <View style={styles.progress}>
              <View
                style={[
                  styles.fill,
                  {width: responsiveWidth(progress ? progress : 0)},
                ]}
              />
            </View>
          ) : null}
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  headerEquifax: {
    backgroundColor: '#323036',
    height: responsiveHeight(11),
  },
  titleStyle: {textTransform: 'none'},
  innerView: {
    borderBottomWidth: 1,
    borderBottomColor: colors.darkGray,
    backgroundColor: 'rgb(41,39,44)',
    width: responsiveWidth(100),
    height: responsiveHeight(5),
    justifyContent: 'center',
  },
  title: {
    width: responsiveWidth(21),
    height: responsiveHeight(2.5),
    right: responsiveWidth(2),
    ...BORDERRADIUS,
    backgroundColor: 'rgb(52,50,55)',
    position: 'absolute',
    justifyContent: 'center',
  },
  type: {
    alignSelf: 'center',
    color: colors.white,
    fontSize: FONT_SIZE.small,
  },
  subtitles: {
    alignSelf: 'center',
    color: colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },
  progress: {
    width: responsiveWidth(100),
    height: responsiveHeight(0.35),
    backgroundColor: colors.grey,
  },
  fill: {
    height: '100%',
    backgroundColor: '#9F78F4',
  },
});

export default _Header;
