import React from 'react';
import {
  ActivityIndicator,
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
import {useSelector} from 'react-redux';
import {Image, Rating} from '../../Components';
import {Edit1} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {isEmptyObject} from '../../Utilities';

export interface Props {
  data: any;
  onPressToPreview(data: any): void;
  onPressToUpdateProfile(): any;
  isEditShow: Boolean;
}

const ProfileCard: React.FC<Props> = ({
  data,
  onPressToPreview,
  onPressToUpdateProfile,
  isEditShow,
}) => {
  const profileUpload = useSelector(
    (state: IState) => state?.user?.profileUpload
  );
  const onPress = () => {
    onPressToPreview(data?.imageUrl || data?.profileImage?.url);
  };

  return (
    <View style={styles.container}>
      {profileUpload.loading ? (
        <View style={styles.imageContainer}>
          <ActivityIndicator
            size={responsiveFontSize(4)}
            color={Colors.primaryButton}
          />
        </View>
      ) : (
        <>
          <TouchableOpacity onPress={onPress}>
            <Image
              style={styles.personImage}
              circular
              size={responsiveHeight(15)}
              resizeMethod={'scale'}
              resizeMode={'cover'}
              placeHolderType={'User'}
              source={{
                uri:
                  data?.imageUrl || data?.profileImage?.url
                    ? data?.imageUrl ===
                      'https://venddeappbucket.s3.amazonaws.com/Resources/Images/ProfileImages/profile.jpg'
                      ? null
                      : data?.imageUrl || data?.profileImage?.url
                    : '',
              }}>
              {isEditShow ? (
                <TouchableOpacity
                  style={styles?.editIconView}
                  onPress={onPressToUpdateProfile}>
                  <Edit1
                    height={responsiveHeight(5)}
                    width={responsiveWidth(7.5)}
                  />
                </TouchableOpacity>
              ) : null}
            </Image>
          </TouchableOpacity>
        </>
      )}
      {!isEmptyObject(data) ? (
        <>
          <Text style={styles.name}>
            {data?.name || data?.firstName + ' ' + data?.lastName}
          </Text>

          <Rating
            rating={data?.rating || data?.averageRating}
            type={'Text'}
            disabled
          />
        </>
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: '9%',
    paddingTop: responsiveHeight(4),
  },
  imageContainer: {
    height: responsiveFontSize(15),
    width: responsiveFontSize(15),
    borderRadius: responsiveFontSize(15) / 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors?.greyText,
    borderWidth: StyleSheet.hairlineWidth,
    marginVertical: '5%',
    marginBottom: '2%',
  },
  editIconView: {
    height: responsiveHeight(7.5),
    width: responsiveHeight(15),
    backgroundColor: 'rgba(5, 5, 5, 0.65)',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: responsiveHeight(9),
  },
  personImage: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors?.greyText,
    borderWidth: StyleSheet.hairlineWidth,
    marginVertical: '5%',
    marginBottom: '2%',
  },

  name: {
    fontFamily: Fonts.bold,
    color: Colors.white,
    fontSize: responsiveWidth(5),
    marginTop: responsiveHeight(2),
    textTransform: 'uppercase',
  },
});

const MemodFuncComponent = React.memo(ProfileCard);
export default MemodFuncComponent;
