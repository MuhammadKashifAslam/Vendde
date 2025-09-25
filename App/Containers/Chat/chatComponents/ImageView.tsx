import React, {useEffect, useState} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Image, Loader} from '../../../Components';
import {Colors} from '../../../Themes';
import {FullScreenImageView} from './';
export interface Props {
  imageSource: string;
  currentMessage: any;
}

const ImageView: React.FC<Props> = ({imageSource, currentMessage}) => {
  const [fullScreenView, setfullScreenView] = useState(false);
  const [imgUrl, setimgUrl] = useState('');
  const [loader, setloader] = useState(true);
  useEffect(() => {
    getUrl();
  }, []);
  const getUrl = async () => {
    setloader(true);
    await currentMessage?.message.media
      .getContentTemporaryUrl()
      .then(function (url) {
        setimgUrl(url);
        setloader(false);
        return url;
      });
  };
  const onPress = () => {
    setfullScreenView(!fullScreenView);
  };
  const closeModal = () => {
    setfullScreenView(false);
  };

  return (
    <View>
      <TouchableOpacity style={styles.container} onPress={onPress}>
        {loader ? (
          <Loader
            loading={true}
            style={styles.tinyLogo}
            color={Colors.white}
            size={responsiveFontSize(4)}
          />
        ) : (
          <Image
            resizeMode={'cover'}
            // placeHolderType={'Car'}
            style={styles.tinyLogo}
            source={{
              uri: imgUrl,
            }}
          />
        )}
      </TouchableOpacity>
      <FullScreenImageView
        closeModal={closeModal}
        visible={fullScreenView}
        imageSource={imgUrl}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {padding: responsiveFontSize(0.5)},
  tinyLogo: {
    width: responsiveFontSize(25),
    height: responsiveFontSize(25),
    borderRadius: responsiveFontSize(1.5),
  },
});

export default ImageView;
