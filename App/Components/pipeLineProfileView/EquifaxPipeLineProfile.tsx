import React, {useEffect} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  GradientButton,
  Header,
  NavigationButton,
  PipeLineHeader,
  SpeedOMeter,
} from '../../Components';
import {FONT_SIZE, IOS} from '../../Constants';
import Step1 from './Step1';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {EquiFaxActions, UserActions} from '../../Constants/ActionNames';

const EquifaxPipeLineProfile = ({
  from,
  memberData,
  pipeline,
  type,
  navigation,
  score,
}: any) => {
  const dispatch = useDispatch();
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const pipeLineOverViewDetails = useSelector(
    (state: IState) => state?.pipeline?.pipeLineOverViewDetails
  );
  const onBackPress = () => {
    if (from === 'Member' || from === 'PipeLine') {
      dispatch(EquiFaxActions.getPreQualificationRequest(userId));
      dispatch(UserActions.getUserAttributeRequest(userId));
    }
    navigation?.goBack();
  };
  const getHeight = () => {
    if ((from === 'Member' && score) || (from === 'PipeLine' && score)) {
      return responsiveHeight(45);
    } else if (
      (from === 'Profile' && score) ||
      (!from && score) ||
      (from === 'marketPlace' && score)
    ) {
      return responsiveHeight(55);
    } else if (
      (from === 'marketPlace' && !score) ||
      (from === 'Profile' && !score)
    ) {
      return responsiveHeight(15);
    } else {
      return responsiveHeight(0);
    }
  };
  return (
    <View style={styles.container}>
      {type !== 1 ? (
        <PipeLineHeader
          translucent
          style={styles?.headerStyle}
          imageStyle={styles?.image}
          loader={pipeLineOverViewDetails?.loading}
          item={selectedPipelineMember}
          onBackPress={onBackPress}
          title={'Scarlett Johanson'}
          subTitle={'Montreal, QC'}
        />
      ) : (
        <Header
          iconStyle={styles?.titleStyle}
          type="Setting_Header"
          titleStyle={styles?.titleStyle}
          title={
            from === 'Profile'
              ? 'Pre-qualification'
              : memberData?.customerProfile?.firstName + "'s Pre-qualification"
          }
          onBackPress={onBackPress}
          style={styles?.headerStyle}
        />
      )}
      <ScrollView contentContainerStyle={LISTPADDINGBOTTOM}>
        <View
          style={[
            styles.topBox,
            {
              height: getHeight(),
              marginTop: getHeight() > 0 ? responsiveHeight(3) : 0,
            },
          ]}>
          <View style={styles.meterView}>
            <SpeedOMeter
              from={'PipeLine'}
              iscreditScore
              innerCircleColor={Colors.transparent}
              labelColor={Colors.white}
              size={responsiveFontSize(27)}
              speed={score}
              creditScore={'Near Prime'}
              style={styles?.speedoMeter}
            />
          </View>
          {(from === 'Profile' || from === 'marketPlace') && (
            <GradientButton
              onPress={() =>
                navigation.navigate(ROUTE.EQUIFAXSTACK, {
                  screen: ROUTE.PERSONALINFO,
                })
              }
              style={[
                styles.editButton,
                {
                  marginTop: score ? responsiveHeight(15) : responsiveHeight(5),
                },
              ]}
              title={'Redo Your Credit Snapshot'}
            />
          )}
        </View>

        <Step1 profileData={memberData?.customerProfile} />
      </ScrollView>
      <NavigationButton
        buttonType={'next'}
        onNextPressed={() =>
          navigation.navigate(
            ROUTE.EQUIFAXSTACK,
            {
              screen: ROUTE.CURRENTADDRESS,
              params: {from: from},
            },
            {data: memberData?.pQPersonalDetail}
          )
        }
        onBackPressed={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgb(36,34,39)',
    flex: 1,
    ...(!IOS ? {paddingTop: responsiveHeight(0)} : null),
  },
  topBox: {
    backgroundColor: 'rgb(47,45,50)',
    marginTop: responsiveHeight(3),
    ...BORDERRADIUSNew,
    height: responsiveHeight(50),
    width: responsiveWidth(90),
    alignSelf: 'center',
  },
  meterView: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  speedoMeter: {
    alignSelf: 'center',
    marginTop: responsiveHeight(20),
  },
  image: {
    marginRight: responsiveWidth(4),
  },
  editButton: {
    height: responsiveHeight(4.5),
    backgroundColor: Colors.primaryButton,
    marginTop: responsiveHeight(15),
    alignSelf: 'center',
    alignItems: 'center',
  },
  headerStyle: {
    width: responsiveWidth(100),
    height: responsiveHeight(10),
    backgroundColor: 'rgb(42,40,47)',
  },
  titleStyle: {
    bottom: responsiveHeight(1),
    textTransform: 'none',
  },
});

export default EquifaxPipeLineProfile;
