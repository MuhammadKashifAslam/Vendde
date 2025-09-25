import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import WebView from 'react-native-webview';
import {VenddeUni, Modal, Header} from '../../Components';
import {Colors} from '../../Themes';

export interface Props {
  videoId?: any;
  from?: any;
  style?: any;
  containerStyle?: any;
  color?: any;
  type?: 'modal' | 'default';
  hostRef?: any;
}

const VideoPlayer: React.FC<Props> = ({
  videoId,
  style,
  color,
  containerStyle,
  type,
  hostRef,
}) => {
  const [showVideoModal, setshowVideoModal] = useState(false);
  const videoView = () => {
    return (
      <View style={[styles.container, containerStyle]}>
        <WebView
          androidLayerType={'hardware'}
          allowsFullscreenVideo={true}
          startInLoadingState
          style={[styles.webView, style]}
          source={{
            ...VenddeUni(videoId, color),
          }}
          automaticallyAdjustContentInsets={false}
          onError={(error) => console.error(error)}
        />
      </View>
    );
  };

  useImperativeHandle(hostRef, () => ({
    openModal,
    closeModal,
    //by doing this we can access these function from parent like ref.current.open/close()
  }));

  const openModal = () => {
    setshowVideoModal(true);
  };
  const closeModal = () => {
    setshowVideoModal(false);
  };

  if (type === 'modal') {
    return (
      <Modal
        statusBarTranslucent={true}
        visible={showVideoModal}
        closeModal={closeModal}>
        <View activeOpacity={1} onPress={closeModal} style={styles.inModal}>
          <Header style={styles.header} onBackPress={closeModal} />
          {videoView()}
        </View>
      </Modal>
    );
  } else {
    return videoView();
  }
};

const styles = StyleSheet.create({
  inModal: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  header: {
    width: responsiveWidth(100),
    marginBottom: '50%',
  },
  container: {height: responsiveHeight(35)},

  webView: {
    height: responsiveHeight(30),
    width: responsiveWidth(100),
    backgroundColor: Colors?.black,
    fontSize: responsiveFontSize(1),
    resizeMode: 'stretch',
  },
});

// export default  VideoPlayer;

const Sheet = forwardRef(
  (props: Props, ref): React.Node => <VideoPlayer {...props} hostRef={ref} />
);

Sheet.displayName = 'VideoPlayer';

module.exports = Sheet;

const MemodFuncComponent = React.memo(Sheet);
export default MemodFuncComponent;
