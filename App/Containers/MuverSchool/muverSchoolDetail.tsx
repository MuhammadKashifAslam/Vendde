import React, {useEffect, useRef, useState} from 'react';
import {BackHandler, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  Header,
  Loader,
  QuizLessonSubmit,
  VenddeLessonPlaceholder,
  VideoPlayer,
  VideosCard,
} from '../../Components';
import AvoideKeyBoard from '../../Components/AvoideKeyBoard/AvoideKeyBoard';
import {FONT_SIZE} from '../../Constants';
import {VenddeUniAction} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';

const MuverPipeLine = ({navigation, route}: any) => {
  const user = useSelector((state: IState) => state?.user?.user);
  const getNextLesson = useSelector(
    (state: IState) => state?.VenddeUniversity?.getNextLesson
  );
  const getPreviousLesson = useSelector(
    (state: IState) => state?.VenddeUniversity?.getPreviousLesson
  );
  const getLessonQuiz = useSelector(
    (state: IState) => state?.VenddeUniversity?.getLessonQuiz
  );
  const setLessonQuiz = useSelector(
    (state: IState) => state?.VenddeUniversity?.setLessonQuiz
  );
  const dispatch = useDispatch();

  const [videoId, setVideoId] = useState('');

  const [isEqual, setIsEqual] = useState(false);
  const [moduleId, setModuleId] = useState(0);
  const titleName = route?.params?.titleName;
  const previousItem = route?.params?.item;
  const moduleIdPrevious = route?.params?.moduleId;
  const [className, setIsClassName] = useState('');
  const [moduleName, setIsModuleName] = useState('');
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const saveQuiz = useRef([]);

  useEffect(() => {
    setIsQuizSubmitted(previousItem?.isLessonCompletedForThisUser);
    setModuleId(moduleIdPrevious);
    dispatch(
      VenddeUniAction.getNextLessonRequest(previousItem?.id, user?.userId)
    );
  }, []);
  const handleBackButtonClick = () => {
    return false;
  };
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackButtonClick
    );

    return () => backHandler.remove();
  }, []);
  useEffect(() => {
    if (previousItem?.videoLink) {
      setVideoId(previousItem?.videoLink);
    }
  }, []);
  const onSaveAndContinuePressed = () => {
    dispatch(VenddeUniAction.setLessonQuizRequest(saveQuiz?.current, moduleId));
  };

  const onPressToPlayVideo = (item:any) => {
    saveQuiz.current = [];
    setIsQuizSubmitted(item?.isLessonCompletedForThisUser);
    setModuleId(item?.moduleId);
    setVideoId(item?.videoLink);
    setIsClassName(item?.name);
    setIsModuleName(item?.moduleName);
    setIsEqual(false);
    dispatch(VenddeUniAction.getLessonQuizSuccess());
    dispatch(VenddeUniAction.getLessonQuizRequest(item?.id, 'previous'));
    let data = {
      UserId: user?.userId,
      LessonId: item?.id,
    };

    dispatch(VenddeUniAction.addUpdateUserLessonRequest(data));
  };
  const onPressToNext = (item:any) => {
    saveQuiz.current = [];
    setIsQuizSubmitted(item?.isLessonCompletedForThisUser);
    setModuleId(item?.moduleId);
    setVideoId(item?.videoLink);
    dispatch(VenddeUniAction.getNextLessonRequest(item?.id, user?.userId));
    setIsClassName(item?.name);
    setIsModuleName(item?.moduleName);
    setIsEqual(false);
  };
  const onPressToSave = (values:any, isMatchAns:any) => {
    if (isMatchAns) {
      const filteredList = saveQuiz?.current?.filter((item:any, index:any) => {
        return item.QuizId !== values.QuizId;
      });
      saveQuiz.current = [...filteredList, values];
      if (getLessonQuiz?.data?.length === saveQuiz.current.length) {
        setIsEqual(true);
      }
    } else {
      const filteredList = saveQuiz?.current?.filter((item:any, index:any) => {
        return item?.QuizId !== values?.QuizId;
      });
      saveQuiz.current = [...filteredList];
      setIsEqual(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        titleStyle={styles?.titleStyle}
        type={'Setting_Header'}
        title={moduleName === '' ? titleName : moduleName}
        onBackPress={navigation.goBack}
      />
      <Loader fullScreen loading={setLessonQuiz?.loading} />
      <AvoideKeyBoard>
        <ScrollView
          contentContainerStyle={LISTPADDINGBOTTOM}
          overScrollMode="never">
          <VideoPlayer videoId={videoId} />
          <Text style={styles.headingText}>
            {className === '' ? previousItem?.name : className}
          </Text>

          {getNextLesson?.loading || getLessonQuiz?.loading ? (
            <VenddeLessonPlaceholder type={'VideoDetail'} />
          ) : (
            <View>
              {getNextLesson?.data ? (
                <VideosCard
                  title={'UP NEXT'}
                  items={[getNextLesson?.data] || []}
                  onPress={onPressToNext}
                />
              ) : null}

              <VideosCard
                type={'Previous'}
                title={'WATCH AGAIN'}
                getPreviousLesson={getPreviousLesson?.data}
                items={getPreviousLesson?.data || []}
                onPress={onPressToPlayVideo}
              />

              <QuizLessonSubmit
                data={getLessonQuiz?.data}
                onPressToSave={onPressToSave}
                isQuizSubmitted={isQuizSubmitted}
              />

              {getLessonQuiz?.data?.length ? (
                isQuizSubmitted === false ? (
                  <Button
                    disabled={!isEqual}
                    title={'Save & Continue'}
                    onPress={onSaveAndContinuePressed}
                    style={
                      isEqual === true ? styles?.colorChange : styles.button
                    }
                  />
                ) : null
              ) : null}
            </View>
          )}
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  headingText: {
    color: Colors.white,
    width: responsiveWidth(90),
    marginTop: responsiveFontSize(3),
    alignSelf: 'center',
    lineHeight: responsiveFontSize(2.4),
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },

  button: {
    opacity: 0.5,
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginVertical: responsiveFontSize(2),
    height: responsiveFontSize(8.5),
    backgroundColor: Colors.primaryLight,
    marginBottom: responsiveFontSize(5),
  },
  colorChange: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginVertical: responsiveFontSize(2),
    height: responsiveFontSize(8.5),
    backgroundColor: Colors?.primaryButton,
    marginBottom: responsiveFontSize(5),
  },
  titleStyle: {
    width: responsiveWidth(90),
  },
});

export default MuverPipeLine;
