import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import WebView from 'react-native-webview';
import {useSelector} from 'react-redux';
import {Header, Modal} from '../../Components';
import {IOS} from '../../Constants';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import Loader from '../Loader/Loader';

const CarFax = ({reportModal, setReportModal}: any) => {
  const CarFaxReport = useSelector(
    (state: IState) => state?.vehicle?.getCarFaxReport
  );

  return CarFaxReport.loading ? (
    <Loader loading={CarFaxReport.loading} fullScreen />
  ) : (
    <Modal visible={reportModal} closeModal={() => setReportModal(false)}>
      <View style={styles.webViewContainer}>
        <Header
          style={styles.header}
          title={'Carfax Report'}
          onBackPress={() => setReportModal(false)}
        />
        <WebView
          androidLayerType={'hardware'}
          style={styles.webView}
          source={{
            uri: CarFaxReport?.data?.reportUrl,
          }}
          onError={(error) => console.error(error)}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  webViewContainer: {
    flex: 1,
    width: responsiveWidth(100),
  },
  header: {
    backgroundColor: Colors.primary,
    ...(!IOS ? {paddingTop: 0} : null),
  },
  webView: {
    width: responsiveWidth(100),
    backgroundColor: Colors?.black,
    fontSize: responsiveFontSize(1),
    resizeMode: 'stretch',
  },
});

export default CarFax;
