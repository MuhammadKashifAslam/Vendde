import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {EquifaxPipeLineProfile, Loader} from '../../Components';
import {StartEquifax} from '../../Containers';

import {IOS} from '../../Constants';
import {EquiFaxActions, UserActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';

import {Colors, Fonts} from '../../Themes';
const PreQualification = ({navigation, route}) => {
  let pipeline = route?.params?.from === 'PipeLine' ? true : false;
  let from = route?.params?.from || 'Profile';
  const dispatch = useDispatch();
  const user = useSelector((state: IState) => state?.user?.user);
  const preQualification = useSelector(
    (state: IState) => state?.equifax?.getPreQualification
  );
  const selectedPipelineMemberId = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember?.id
  );
  const eqScore = useSelector(
    (state: IState) => state?.user?.getUserAttribute?.data?.eqScore
  );
  const [loader, setLoader]: any = useState(true);
  const [redo, setRedo] = useState(false);
  useEffect(() => {
    if (!pipeline && from !== 'Member') {
      dispatch(
        UserActions.getUserAttributeRequest(
          pipeline ? selectedPipelineMemberId : user.userId
        )
      );
      dispatch(
        EquiFaxActions.getPreQualificationRequest(
          pipeline ? selectedPipelineMemberId : user.userId
        )
      );
    }
  }, []);
  useEffect(() => {
    setLoader(preQualification.loading);
  }, [preQualification.loading]);

  return (
    <View style={styles.container}>
      <Loader fullScreen loading={loader} />
      {user?.isPrequalified ||
      (preQualification?.data !== null &&
        preQualification?.data?.preQualification !== null) ? (
        <EquifaxPipeLineProfile
          score={eqScore}
          setRedo={() => {
            setRedo(true);
          }}
          memberData={preQualification?.data}
          type={1}
          navigation={navigation}
          pipeline={pipeline}
          from={from}
        />
      ) : (
        <StartEquifax from={from} navigation={navigation} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  picker: {
    marginVertical: '5%',
  },
  SubContainer: {
    flex: 1,
    paddingHorizontal: '5%',
  },
  optionsContainer: {
    width: '33.2%',
    marginRight: responsiveWidth(11.2),
    zIndex: 5,
  },

  ButtonsView: {
    flexDirection: 'row',

    marginVertical: '5%',
  },
  searchButton: {
    backgroundColor: Colors?.optionsView,
    flex: 1,
    marginHorizontal: 1,
  },
  selectedButton: {backgroundColor: '#484065'},

  searchButtonTitle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
  },
  textInputView: {
    backgroundColor: Colors?.skeletonBackground,
    borderWidth: 1,
    borderColor: Colors?.optionsView,
    borderRadius: 3,
    marginBottom: '3%',
  },
  optionsView: {
    backgroundColor: Colors?.optionsView,
    borderColor: Colors?.greyText,
    borderRadius: 5,
    height: responsiveHeight(6),
  },
  titleContainer: {
    backgroundColor: Colors?.primary,
  },
  personaldetailscontainer: {
    marginVertical: '10%',
  },
  Clickcontainer: {flexDirection: 'row', marginBottom: '10%'},
  Linkcolour: {color: Colors?.primaryButton},
  smallPickerContainer: {
    flexDirection: 'row',
    marginBottom: '10%',
    justifyContent: 'space-around',
    ...(IOS ? {zIndex: 1} : null),
  },
});

export default PreQualification;
