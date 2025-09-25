import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Modal} from '..';
import {
  EquifaxPipeLineProfile,
  SpeedOMeter,
  ToolTipComponent,
} from '../../Components';
import {FONT_SIZE, toolTipTypes, UserRole} from '../../Constants';
import {
  EquiFaxActions,
  PipeLineActions,
  UserActions,
} from '../../Constants/ActionNames';
import {EquifaxScreen} from '../../Containers';
import {EquiFax} from '../../Images/SVGIcons/SvgIcons';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {catchError} from '../../Utilities';
import ItemContainer from '../ItemContainer/ItemContainer';

export interface Props {
  navigation?: any;
  type?: 'meter' | 'old' | 'marketPlace';
  descriptionStyle?: any;
  equifaxStyle?: any;
  from?: any;
  screen?: any;
  memberId?: any;
  openVisible?: any;
  setmodalVisible?(): void;
  bgColor?: any;
  titleStyle?: any;
}

const EquifaxScren: React.FC<Props> = ({
  navigation,
  type,
  descriptionStyle,
  equifaxStyle,
  connectedMemberId,
  from,
  openVisible = false,
  titleStyle,
}) => {
  const preQualification = useSelector(
    (state: IState) => state?.equifax?.getPreQualification
  );
  const eqScore = useSelector(
    (state: IState) => state?.user?.getUserAttribute?.data
  );
  const user = useSelector((state: IState) => state.user.user);
  const [redo, setRedo] = useState(false);
  const [modalVisible, setmodalVisible] = useState(openVisible);
  const [types, setTypes]: any = useState('');
  const dispatch = useDispatch();
  const selectedPipelineMemberId = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember?.userId
  );
  useEffect(() => {
    dispatch(
      EquiFaxActions.getPreQualificationRequest(
        (from === 'PipeLine' && selectedPipelineMemberId) ||
          (from === 'Member' && connectedMemberId) ||
          (from === 'marketPlace' && user.userId) ||
          (from === 'Profile' && user.userId)
      )
    );
    dispatch(
      UserActions.getUserAttributeRequest(
        (from === 'PipeLine' && selectedPipelineMemberId) ||
          (from === 'Member' && connectedMemberId) ||
          (from === 'marketPlace' && user.userId) ||
          (from === 'Profile' && user.userId)
      )
    );
    setmodalVisible(openVisible);
  }, [openVisible]);
  const openModal = () => {
    if (from === 'PipeLine') {
      if (preQualification?.data?.preQualification) {
        setmodalVisible(true);
      } else {
        catchError(
          'This Member has not submitted pre-qualification application'
        );
        return;
      }
    }
    if (eqScore?.eqScore) {
      return;
    } else {
      setmodalVisible(true);
    }
  };

  return (
    <>
      {(from === 'Profile' || from === 'marketPlace') &&
      user.isPrequalified &&
      eqScore?.eqScore ? (
        <TouchableOpacity
          style={styles.speedOMeter}
          activeOpacity={0.99}
          onPress={() =>
            navigation.navigate(ROUTE.MUVERPIPELINE, {
              screen: ROUTE.PREQUALIFICATIONSCREEN,
              params: {from},
            })
          }
          disabled={from === 'marketPlace' ? true : false}>
          <SpeedOMeter
            iscreditScore
            innerCircleColor={Colors.transparent}
            labelColor={Colors.white}
            size={responsiveFontSize(27)}
            speed={eqScore?.eqScore}
            creditScore={'Near Prime'}
          />
        </TouchableOpacity>
      ) : (
        <ItemContainer
          titleStyle={titleStyle}
          style={descriptionStyle}
          {...(from !== 'marketPlace' ? {title: 'Credit Snapshot'} : null)}
          {...(from !== 'marketPlace'
            ? {
                description:
                  'Secure your financing interest rate range in minutes',
              }
            : null)}
          descriptionStyle={descriptionStyle && descriptionStyle}>
          <TouchableOpacity
            onPress={() => {
              (from === 'Member' &&
                preQualification?.data?.preQualification === null) ||
              (from === 'PipeLine' &&
                preQualification?.data?.preQualification === null)
                ? navigation.navigate(ROUTE.EQUIFAXSTACK, {
                    screen: ROUTE.EMPTYEQUIFAX,
                    params: {from},
                  })
                : navigation.navigate(ROUTE.MUVERPIPELINE, {
                    screen: ROUTE.PREQUALIFICATIONSCREEN,
                    params: {from},
                  });
            }}
            style={[styles.btn, equifaxStyle]}>
            <EquiFax
              height={responsiveHeight(10)}
              width={responsiveHeight(10)}
              color={'white'}
            />
          </TouchableOpacity>
        </ItemContainer>
      )}
    </>
  );
};

// styles
const styles = StyleSheet.create({
  btn: {
    width: responsiveWidth(85),
    height: responsiveHeight(7),
    alignItems: 'center',
    backgroundColor: Colors.secondaryButtonDark,
    ...BORDERRADIUSNew,
    justifyContent: 'center',

    alignSelf: 'center',
  },
  speedOMeter: {
    height: responsiveHeight(40),
    alignSelf: 'center',
    marginTop: responsiveHeight(-5),
  },

  calculatorRowRightTextUnderlined: {
    fontSize: FONT_SIZE.small,
    textAlign: 'right',
    color: Colors.white,
    fontFamily: Fonts.regular,
    marginTop: responsiveHeight(0.5),
  },
});

export default EquifaxScren;
