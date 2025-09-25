import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {QuizOfLessonDesign} from '../../Components';
//eslint-disable-next-line
import {IState} from '../../Models';

export interface Props {
  data?: any;
  onPressToSave?(): void;
  isQuizSubmitted?: any;
}

const QuizLessonSubmit: React.FC<Props> = ({
  data,
  onPressToSave,
  isQuizSubmitted,
}) => {
  const user = useSelector((state: IState) => state?.user?.user);

  const keyExtractor = (index: any) => index.toString();

  const BottomRow = ({item}: any) => {
    return (
      <QuizOfLessonDesign
        item={item}
        onPressToAdd={onPressToSave}
        userId={user?.userId}
        isQuizSubmitted={isQuizSubmitted}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.flatList2}
        showsVerticalScrollIndicator={false}
        data={data || []}
        keyExtractor={keyExtractor}
        renderItem={BottomRow}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flatList2: {
    marginVertical: responsiveHeight(5),
    width: responsiveWidth(95),
    alignSelf: 'center',
  },
});

export default QuizLessonSubmit;
