import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../../Themes';

export interface Props {
  fileName: string;
  onPress(url): void;
  currentMessage: any;
}
const DocumentView = ({fileName, onPress, currentMessage}) => {
  const [docUrl, setdocUrl] = useState('');
  useEffect(() => {
    getUrl();
  }, []);
  const getUrl = async () => {
    await currentMessage?.message.media
      .getContentTemporaryUrl()
      .then(function (url) {
        setdocUrl(url);
        return url;
      });
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text} onPress={() => onPress(docUrl)}>
        {fileName}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {padding: responsiveFontSize(1.5)},
  text: {
    textDecorationLine: 'underline',
    color: Colors.white,
    fontFamily: Fonts.light,
    fontSize: 16,
  },
});

export default DocumentView;
