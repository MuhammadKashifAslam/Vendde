import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Header, VenddeLessonPlaceholder} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {VenddeUniAction} from '../../Constants/ActionNames';
import {Arrow} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';

const MuverPipeLine = ({navigation}: any) => {
  const dispatch = useDispatch();
  const getAllModule = useSelector(
    (state: IState) => state?.VenddeUniversity?.getAllModule
  );
  const [refresh, setRefresh]: any = useState(false);

  useEffect(() => {
    dispatch(VenddeUniAction.getAllModuleRequest());
  }, []);
  const onPressNext = (item: any) => {
    navigation.navigate(ROUTE.MuverClassesAndLesson, {data: item});
  };

  const Steps = ({item, index}: any) => {
    let w = (90 / item?.totalLessons) * item?.completedLessons;
    return (
      // <Animated.View entering={FadeIn.delay(100 * index)}>
      <TouchableOpacity
        onPress={() => onPressNext(item)}
        style={styles.mainView}>
        <View style={styles.row}>
          <Text style={styles.text}>{item?.name}</Text>
          <Arrow
            height={responsiveFontSize(2)}
            width={responsiveFontSize(2)}
            fill={Colors.white}
          />
          <Text style={styles.textRight}>
            {item?.completedLessons}/{item?.totalLessons}
          </Text>
        </View>
        <View style={styles.total}>
          <View style={[styles.progress, {width: responsiveWidth(w)}]} />
        </View>
      </TouchableOpacity>
      // </Animated.View>
    );
  };
  const onRefresh = () => {
    dispatch(VenddeUniAction.getAllModuleRequest());
  };
  const keyExtractor = (item: any, index: any) => index.toString();
  const renderItem = ({item, index}: any) => {
    return <Steps index={index} item={item} />;
  };

  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Vendde.U'}
        onBackPress={navigation.goBack}
      />
      <View style={styles.header}>
        <Text style={styles.heading}>CURRICULUM</Text>
        <Text style={styles.description}>
          Your OMVIC licence will renew Oct 27th, 2021.
        </Text>
      </View>

      {getAllModule?.loading ? (
        <VenddeLessonPlaceholder type={'Module'} />
      ) : (
        <FlatList
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          data={getAllModule?.data}
          refreshing={refresh}
          onRefresh={onRefresh}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    width: responsiveWidth(91),
    alignSelf: 'center',
    borderBottomColor: Colors.optionsView,
    borderBottomWidth: responsiveHeight(0.55),
    marginVertical: responsiveHeight(2),
  },
  heading: {
    marginTop: responsiveHeight(4),
    fontSize: FONT_SIZE.x3Large,
    color: '#fff',
    fontFamily: Fonts.bold,
  },
  description: {
    fontSize: FONT_SIZE.small,
    color: '#fff',
    paddingVertical: responsiveHeight(1.5),
  },
  mainView: {
    alignItems: 'center',
    width: responsiveWidth(90),
    alignSelf: 'center',
    justifyContent: 'flex-end',
    marginTop: responsiveHeight(0.5),
    height: responsiveHeight(10),
  },
  row: {
    flexDirection: 'row',
    width: responsiveWidth(90),
    alignItems: 'center',
  },
  text: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginRight: responsiveWidth(3),
  },
  textRight: {
    color: '#fff',
    flex: 1,
    textAlign: 'right',
    fontSize: FONT_SIZE.small,
  },
  total: {
    width: responsiveWidth(90),
    marginTop: responsiveHeight(1),
    height: responsiveHeight(0.5),
    backgroundColor: Colors?.skeletonBackground,
  },
  progress: {
    width: responsiveWidth(20),
    height: responsiveHeight(0.4),
    backgroundColor: Colors.primaryButton,
  },
  contentContainer: {
    paddingTop: responsiveHeight(2),
  },
});

export default MuverPipeLine;
