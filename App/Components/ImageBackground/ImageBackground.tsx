import React, {ReactElement, useEffect, useRef, useState} from 'react';
import {ActivityIndicator, StyleProp, StyleSheet, View} from 'react-native';
import FastImage, {
  FastImageProps,
  ImageStyle,
  Priority,
} from 'react-native-fast-image';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ImagePlaceHolder} from '../../Constants';
import {Colors} from '../../Themes';
import {makeUrl} from '../../Utilities';

declare type Cache = 'immutable' | 'web' | 'cacheOnly';
declare type Source = {
  uri?: string;
  headers?: {
    [key: string]: string;
  };
  priority?: Priority;
  cache?: Cache;
};

export interface Props extends FastImageProps {
  style?: StyleProp<ImageStyle>;
  ImageBackGroundContainerStyle?: StyleProp<ImageStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  size?: number;

  circular?: boolean;
  resizeMode?: 'stretch' | 'contain' | 'cover';

  children?: ReactElement;

  placeHolderType?: 'Car' | 'User' | 'Default' | 'None';
  loaderType?: 'SkeletonPlaceholder' | 'ActivityIndicator' | 'None';
}

const ImageBackground: React.FC<Props> = ({
  circular,
  size,
  resizeMode,
  style,
  imageStyle,
  source,
  children,
  placeHolderType,
  loaderType,
  ImageBackGroundContainerStyle,
  showAlert,
  ...restProps
}) => {
  const [uri, seturi] = useState(source);

  const placeHolderUri = useRef(
    placeHolderType === 'Car'
      ? ImagePlaceHolder.placeHolderVehicle
      : placeHolderType === 'User'
      ? ImagePlaceHolder.placeHolderUser
      : placeHolderType === 'None'
      ? ''
      : ImagePlaceHolder.placeHoldersimple
  ).current;

  const [loading, setloading] = useState(true);
  const [error, seterror] = useState(false);

  const onLoadStart = () => {
    setloading(true);
  };

  const onLoadEnd = () => {
    setTimeout(() => {
      setloading(false);
    }, 1000);
  };

  // const onError = () => {
  //   seterror(true);
  // };

  const loader = () => {
    return (
      <View style={[style, styles.loader]}>
        <ActivityIndicator size={responsiveFontSize(4)} color={Colors.white} />
      </View>
    );
  };

  useEffect(() => {
    let url = makeUrl(source, placeHolderUri);

    if (url.uri) {
      seturi(url);
    } else if (url?.uri === '') {
      setloading(false);
      seturi(url);
    } else {
      seturi(source);
    }

    seterror(false);
  }, [source]);

  return (
    <View style={[ImageBackGroundContainerStyle]}>
      {loading && loaderType !== 'None' && loader()}
      <FastImage
        onLoadStart={onLoadStart}
        onLoadEnd={onLoadEnd}
        // onError={onError}
        resizeMode={resizeMode}
        source={uri}
        style={[styles.imageStyle, style]}
        {...restProps}>
        {children}
      </FastImage>
    </View>
  );
};

ImageBackground.defaultProps = {
  size: responsiveFontSize(5),
  circular: false,
  style: {
    height: '100%',
    width: '100%',
  },

  resizeMode: 'cover',
  placeHolderType: 'Default',
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skeletonPlaceHolder: {
    backgroundColor: 'grey',
  },
  imageStyle: {
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(52, 52, 52, 0.3)',
  },

  loader: {
    position: 'absolute',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 0,
  },
});

export default ImageBackground;
