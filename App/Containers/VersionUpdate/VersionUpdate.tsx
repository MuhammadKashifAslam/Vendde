import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import VersionCheck from 'react-native-version-check';
import {Button, Modal} from '../../Components';
import {ASYNC_VAR, FONT_SIZE, IOS} from '../../Constants';
import {APIURL, BASEURL} from '../../Constants/BaseUrl';
import {VersionsUpdate} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {
  getFromAsyncStorage,
  openLink,
  saveInAsyncStorage,
} from '../../Utilities';

const VersionUpdate = () => {
  const [isVersionUpdate, setIsVersionUpdate] = useState(false);
  const [latestVersion, setLatestVersion] = useState('');
  const playstoreUrl = useRef('');

  const checkIosVersion = async () => {
    try {
      let versionConfig = {};

      const currentVersion = VersionCheck.getCurrentVersion();
      const packageName = await VersionCheck.getPackageName();

      versionConfig['provider'] = () =>
        fetch(`https://itunes.apple.com/ca/lookup?bundleId=${packageName}`)
          .then((r) => r.json())
          .then((res) => {
            playstoreUrl.current = res?.results[0]?.trackViewUrl;
            return res?.results[0]?.version || currentVersion;
          });

      const latestVersionLocal = await VersionCheck.getLatestVersion(
        versionConfig
      );
      setLatestVersion(latestVersionLocal);
      const updateNeeded = await VersionCheck.needUpdate({
        latestVersionLocal,
        currentVersion,
        provider: IOS ? 'appStore' : 'playStore',
      });

      if (updateNeeded && updateNeeded?.isNeeded) {
        setIsVersionUpdate(true);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    clearImageCacheAfterUpdate();
    if (BASEURL !== APIURL.prod) {
      //added this condition so that our QA team doesn't get effected by version check
      return;
    }
    if (IOS) {
      checkIosVersion();
      return;
    }
    VersionCheck.needUpdate({
      country: 'US',
    }).then(async (res: any) => {
      if (res) {
        setLatestVersion(res?.latestVersion);
        if (res.isNeeded) {
          setIsVersionUpdate(true);
          playstoreUrl.current = res?.storeUrl;
        }
      }
    });
  }, []);

  const clearImageCacheAfterUpdate = async () => {
    const currentVersion = VersionCheck.getCurrentVersion();

    const lastLocalVersion = await (
      await getFromAsyncStorage(ASYNC_VAR.APP_VERSION)
    ).value;

    if (!lastLocalVersion) {
      saveInAsyncStorage(ASYNC_VAR.APP_VERSION, currentVersion);
      return;
    }

    const updateNeeded = await VersionCheck.needUpdate({
      latestVersion: currentVersion,
      currentVersion: lastLocalVersion,
      provider: IOS ? 'appStore' : 'playStore',
    });

    if (updateNeeded && updateNeeded?.isNeeded) {
      await FastImage.clearMemoryCache();
      await FastImage.clearDiskCache();
      saveInAsyncStorage(ASYNC_VAR.APP_VERSION, currentVersion);
    }
  };
  const onUpgradePressed = () => {
    openLink(playstoreUrl.current);
  };

  return (
    <View>
      {isVersionUpdate && (
        <Modal visible={isVersionUpdate}>
          <View style={styles?.container}>
            <VersionsUpdate
              width={responsiveWidth(40)}
              height={responsiveHeight(20)}
            />

            <Text style={styles?.desTextStyle}>
              {`For more feature's and better user experience in vendde, please update to the latest version.`}
            </Text>

            <Button
              title={'Update'}
              onPress={onUpgradePressed}
              style={styles.button}
            />
            <Text style={styles?.versionStyle}>
              {`Version ${latestVersion} is available`}
            </Text>
          </View>
        </Modal>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.primary,
    width: responsiveWidth(100),
    ...BORDERRADIUS,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  desTextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    paddingTop: responsiveHeight(2),
    paddingLeft: responsiveWidth(3),
    width: responsiveWidth(95),
    alignSelf: 'center',
  },

  button: {
    marginTop: responsiveHeight(7),
    width: responsiveWidth(90),
    alignSelf: 'center',
    borderRadius: responsiveFontSize(8),
  },
  versionStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontWeight: 'bold',
    paddingLeft: responsiveWidth(3),
    marginTop: responsiveHeight(2),
  },
});

export default VersionUpdate;
