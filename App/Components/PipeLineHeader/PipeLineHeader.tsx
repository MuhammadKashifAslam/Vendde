import React, {useEffect, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Image, Loader, Modal} from '../';
import {FONT_SIZE, FunnelTypes, IOS} from '../../Constants';
import {Arrow, ArrowBack} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {STATUSBARHEIGHT} from '../../Themes/Helpers';
import PipeLineProfileView from '../pipeLineProfileView/PipeLineProfileView';

export interface Props {
  item: any;
  onBackPress(): void;
  subTitle?: string;
  translucent?: boolean;
  imageStyle?: any;
  from?: any;
  style?: StyleProp<ViewStyle>;
  title?: any;
  loader?: any;
  MemberProfileShow: void;
}
const PipeLineHeader: React.FC<Props> = ({
  item,
  onBackPress,
  translucent,
  style,
  imageStyle,
  from,
  MemberProfileShow,
}) => {
  const pipeLineOverViewDetailsLoading = useSelector(
    (state: IState) => state?.pipeline?.pipeLineOverViewDetails.loading
  );
  const pipeLineDetailInProcessLoading = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess.loading
  );
  const selectedPipelineMember = useSelector(
    (state: IState) => state.pipeline.selectedPipelineMember
  );
  const onPressProfile = () => {
    if (visible) {
      setVisible(false);
    } else {
      MemberProfileShow && MemberProfileShow();
      setVisible(true);
    }
  };
  const closeModal = () => {
    setVisible(false);
  };

  const [userData, setuserData] = useState({
    image: '',
    name: '',
    address: '',
  });
  const [visible, setVisible] = useState(false);
  const getAddress = () => {
    if (item?.city) {
      return item?.city + '' + ((item?.state ? ', ' : '') + item?.state);
    }
    return (
      (item?.userAddress?.city || '') +
      (item?.userAddress?.province ? ` ${item.userAddress?.province}` : '')
    );
  };
  useEffect(() => {
    let user = {
      image: item?.profilePicture || item?.imageUrl,
      name:
        item?.name || (item?.firstName || '') + ' ' + (item?.lastName || ''),
      address: getAddress(),
    };

    setuserData(user);
  }, [item]);

  return (
    <LinearGradient
      style={[
        styles.container,
        translucent ? (IOS ? styles.statusBar : null) : styles.statusBar,
        style,
      ]}
      colors={['#333333', '#1F1F1F']}>
      <TouchableOpacity onPress={onBackPress} style={styles.crossButtonView}>
        <Arrow
          height={FONT_SIZE.x4Large}
          width={FONT_SIZE.x4Large}
          color={Colors.white}
          style={styles.backButton}
        />
      </TouchableOpacity>
      <View style={styles.HeaderView}>
        <Text numberOfLines={1} style={[styles.headerText]}>
          {userData.name}
        </Text>

        <Text style={styles.sub_title}>
          {userData.address}
          {'\t'}{' '}
          {__DEV__
            ? item?.pipeLineDealStatuses?.pipeLineDetails?.length
              ? item?.pipeLineDealStatuses?.pipeLineDetails[0]?.pipeLineId
              : 0 + '(PIPELINE ID)'
            : ''}
        </Text>
      </View>
      {(
        selectedPipelineMember?.funnelTypeId === FunnelTypes.Consign ||
        selectedPipelineMember?.funnelTypeId === FunnelTypes.Sell
          ? pipeLineOverViewDetailsLoading
          : pipeLineDetailInProcessLoading
      ) ? (
        <View style={{flex: 0.25}}>
          <Loader
            loading={
              selectedPipelineMember?.funnelTypeId === FunnelTypes.Consign ||
              selectedPipelineMember?.funnelTypeId === FunnelTypes.Sell
                ? pipeLineOverViewDetailsLoading
                : pipeLineDetailInProcessLoading
            }
          />
        </View>
      ) : (
        <TouchableOpacity
          disabled={from === 'nestedHeader' || !MemberProfileShow}
          onPress={from === 'nestedHeader' ? () => {} : onPressProfile}>
          <Image
            style={[styles?.imageStyle, imageStyle]}
            circular={true}
            resizeMode={'cover'}
            size={responsiveFontSize(5)}
            placeHolderType={'User'}
            loaderType={'ActivityIndicator'}
            source={{uri: userData?.image ? userData?.image : ''}}
          />
        </TouchableOpacity>
      )}
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryBorderColor,
    paddingBottom: responsiveHeight(2),
  },
  HeaderView: {
    flex: 1,
    paddingLeft: responsiveWidth(4),
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: FONT_SIZE.large,
    textTransform: 'capitalize',
  },
  button: {
    backgroundColor: Colors?.dimWhite,
    width: '55%',
    borderRadius: 3,
    color: Colors?.white,
    height: responsiveHeight(6.5),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors?.greyText,
    marginLeft: responsiveWidth(0.4),
  },
  imageStyle: {
    marginRight: responsiveWidth(4),
    backgroundColor: 'tranparent',
    borderWidth: responsiveFontSize(0.2),
    borderColor: Colors?.gray,
  },
  sub_title: {
    textAlign: 'left',
    color: 'white',
    fontSize: FONT_SIZE.small,
    textTransform: 'capitalize',
    fontFamily: Fonts.regular,
  },
  crossButtonView: {
    alignSelf: 'center',
    paddingLeft: responsiveWidth(4),
  },
  backButton: {transform: [{rotateY: '180deg'}]},
  statusBar: {
    ...STATUSBARHEIGHT,
    paddingTop: responsiveHeight(6),
  },
});

export default PipeLineHeader;
