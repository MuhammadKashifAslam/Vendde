import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {WebView} from 'react-native-webview';
import {Header, Loader, MainHeader} from '../../Components';

import {catchError} from '../../Utilities';
import {Colors} from '../../Themes';

const BecomeAVenddor = ({navigation}) => {
  const [isLoading, setisLoading] = useState(true);

  const webRef = useRef(null);

  const loader = () => {
    return (
      <View style={styles.loaderContainer}>
        <Loader loading={true} />
      </View>
    );
  };

  const onLoading = () => {
    setisLoading(true);
  };

  const onLoadingEnd = () => {
    setisLoading(false);
    webRef.current.injectJavaScript(runFirst);
  };

  const INJECTEDJAVASCRIPT = `const meta = document.createElement('meta'); meta.setAttribute('content', 'width=device-width, initial-scale=0.5, maximum-scale=0.5, user-scalable=0'); meta.setAttribute('name', 'viewport'); document.getElementsByTagName('head')[0].appendChild(meta); `;
  //  let header = document.getElementById("become-hero")
  const runFirst = `

  let header = document.getElementById("BecomeVenddorHeader")

  let heroSection = document.getElementById("become-hero")
  let footer=document.getElementById("cookieconsent:desc")


  header.style.display = "none"
  footer.style.display = "none"
  heroSection.style.paddingTop = "0"

  
  //true; // note: this is required, or you'll sometimes get silent failures
     
      `;

  useEffect(() => {
    catchError('work in progress', 'Info');
    //TODO:
  }, []);

  return (
    <View style={styles.container}>
      <MainHeader hideBell navigation={navigation} />
      <WebView
        injectedJavaScriptBeforeContentLoaded={runFirst}
        style={styles.webViewVontainer}
        javaScriptEnabled={true}
        mixedContentMode={'compatibility'}
        ref={webRef}
        domStorageEnabled={true}
        onMessage={(event) => {
          let id = event.nativeEvent.data;
        }}
        onLoadStart={onLoading}
        onLoadEnd={onLoadingEnd}
        source={{uri: `https://staging.vendde.com/BecomeMuver`}}
        // source={{
        //   uri: `https://en.unesco.org/inclusivepolicylab/sites/default/files/dummy-pdf_2.pdf`,
        // }}
        //TODO:  add prod url as well
      />
      {isLoading ? loader() : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  webViewVontainer: {
    backgroundColor: Colors.primary,
  },

  loaderContainer: {
    height: responsiveHeight(100),
    position: 'absolute',
    alignSelf: 'center',
  },
});

export default BecomeAVenddor;
