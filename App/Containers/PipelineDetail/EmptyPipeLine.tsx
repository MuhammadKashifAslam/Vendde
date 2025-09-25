import React from 'react';
import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {EmptyScreenMessage} from '../../Components';
import {FONT_SIZE, PipeLineType} from '../../Constants';
import {EMPTY_List_MESSAGE} from '../../Constants/EmptyListMessages';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {capitalizeFirstLertter} from '../../Utilities';

const EmptyPipeLine = (type: any) => {
  const name = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember?.name
  );
  return (
    <EmptyScreenMessage
      headingStyle={styles.heading}
      detailsStyle={styles.description}
      textWraperStyle={styles.emptyView}
      message={
        type?.type === PipeLineType.InProcess
          ? EMPTY_List_MESSAGE.EMPTY_PIPELINE_INPROCESS
          : EMPTY_List_MESSAGE.EMPTY_PIPELINE
      }
      name={
        type?.type === PipeLineType.InProcess
          ? ''
          : name
          ? capitalizeFirstLertter(name?.split(' ')[0]) + "'s Garage "
          : 'Garage'
      }
      type={type?.type}
    />
  );
};

// styles
const styles = StyleSheet.create({
  emptyView: {
    padding: responsiveWidth(2),
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
    alignItems: 'flex-start',
  },
  heading: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
    marginTop: responsiveHeight(4),
  },
  description: {
    color: Colors.white,
    lineHeight: responsiveHeight(3),
    width: responsiveWidth(90),
    marginTop: responsiveHeight(2),
    marginLeft: responsiveHeight(0.5),
    textAlign: 'justify',
    fontSize: FONT_SIZE.small,
  },
});

export default EmptyPipeLine;
