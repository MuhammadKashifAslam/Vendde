import React, {useEffect, useState} from 'react';
import {SectionList, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Header,
  LessonVideoCard,
  VenddeLessonPlaceholder,
} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {VenddeUniAction} from '../../Constants/ActionNames';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';

const MuverClassesAndLesson = ({navigation, route}: any) => {
  const getAllClassesByModuleId = useSelector(
    (state: IState) => state?.VenddeUniversity?.getAllClassesByModuleId
  );
  const payLoad = route?.params?.data;
  const [refresh, setRefresh] = useState(false);
  const [moduleName, setModuleName] = useState('');
  const [moduleId, setModuleId] = useState('');
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(VenddeUniAction.getAllClassesByModuleIdRequest(payLoad?.id));
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', goBack);
    return unsubscribe;
  }, []);

  const goBack = () => {
    dispatch(VenddeUniAction.getAllClassesByModuleIdSuccess(null));
  };

  const onBackPressed = () => {
    setTimeout(() => {
      dispatch(VenddeUniAction.getAllClassesByModuleIdSuccess(null));
    }, 1);
    navigation.goBack();
  };
  useEffect(() => {
    setModuleName(payLoad?.name);
    setModuleId(payLoad?.id);
  }, [getAllClassesByModuleId?.data]);

  const onRefresh = () => {
    dispatch(VenddeUniAction.getAllClassesByModuleIdRequest(payLoad?.id));
  };
  const onPressToNext = (id: any, item: any) => {
    navigation.navigate(ROUTE?.MUVERSCHOOLDETAIL, {
      item: item,
      classId: id,
      titleName: moduleName,
      moduleId: moduleId,
    });
  };

  const renderItem = ({item}: any) => {
    return <LessonVideoCard item={item} onPress={onPressToNext} />;
  };

  const lessonTitle = ({
    section: {name, lessonsCompletedInThisClass, lessonsInThisClass},
  }) => {
    return (
      // <Animated.View entering={LightSpeedInRight.delay(200)}>
      <View style={styles.sectionHeader}>
        <Text style={styles.titleText}>{name}</Text>
        <Text style={styles?.progress}>
          {lessonsCompletedInThisClass}/{lessonsInThisClass}
        </Text>
      </View>
      // </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        titleStyle={styles?.titleStyle}
        type={'Setting_Header'}
        title={moduleName}
        onBackPress={onBackPressed}
      />
      {getAllClassesByModuleId?.loading && !getAllClassesByModuleId?.data ? (
        <VenddeLessonPlaceholder type={'classes'} />
      ) : (
        <SectionList
          contentContainerStyle={LISTPADDINGBOTTOM}
          sections={getAllClassesByModuleId?.data || []}
          keyExtractor={(item, index) => item + index}
          renderItem={renderItem}
          initialNumToRender={5}
          refreshing={refresh}
          onRefresh={onRefresh}
          renderSectionHeader={lessonTitle}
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
    color: Colors?.white,
  },
  titleText: {
    marginTop: responsiveFontSize(4),
    fontSize: FONT_SIZE.x1Large,
    fontWeight: 'bold',
    color: Colors?.white,
    width: '80%',
  },
  sectionHeader: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '95%',
    alignSelf: 'center',
    borderBottomColor: Colors?.primaryButton,
    borderBottomWidth: 1,
    paddingBottom: responsiveFontSize(0.7),
  },
  progress: {
    color: Colors?.white,
    marginTop: responsiveFontSize(4),
    fontWeight: 'bold',
    fontSize: FONT_SIZE.x2Large,
  },

  titleStyle: {
    width: responsiveWidth(80),
  },
});

export default MuverClassesAndLesson;
