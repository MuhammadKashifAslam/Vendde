//import {GoogleSignin} from '@react-native-google-signin/google-signin';
import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Header, Loader, MiddleText} from '../../Components';
import {UserActions} from '../../Constants/ActionNames';
import {
  Facebook,
  Google,
  Instagram,
  Twitter,
} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';

const Setting = ({navigation}: any) => {
  const dispatch = useDispatch();

  const connectedsocialaccounts = useSelector(
    (state: IState) => state?.user?.connectedsocialaccounts
  );
  const user = useSelector((state: IState) => state?.user?.user);

  useEffect(() => {
    if (user) {
      dispatch(UserActions.getconnectedsocialaccountsRequest(user.userId));
    }
  }, []);
  useEffect(() => {
    if (connectedsocialaccounts) {
      if (connectedsocialaccounts?.data) {
        let accountdata = connectedsocialaccounts?.data;
        const newArr = accountdata.map((item: any) => {
          const newArrj = list.map((itemoflist: any) => {
            if (itemoflist.type === item.type) {
              itemoflist.Status = 'Disconnect';
              itemoflist.email = item.email;
              itemoflist.username = item.name;
            }
            return itemoflist;
          });

          setlist([...newArrj]);
        });
      }
    }
  }, []);

  const [list, setlist] = useState([
    {
      id: '1',
      name: 'Instagram',
      Status: 'Connect',
      Image: Instagram,
      email: '',
      username: '',
    },
    {
      id: '2',
      name: 'Twitter',
      Status: 'Connect',
      Image: Twitter,
      email: '',
      username: '',
    },
    {
      id: '3',
      name: 'Facebook',
      Status: 'Connect',
      Image: Facebook,
      email: '',
      username: '',
    },
    {
      id: '4',
      name: 'Google',
      Status: 'Connect',
      Image: Google,
      email: '',
      username: '',
    },
  ]);

  const renderItem = (item: any) => {
    const onPress = () => {
      const newArr = list.map((itemoflist: any) => {
        if (itemoflist.id === item.id) {
          itemoflist.Status === 'Disconnect'
            ? (itemoflist.Status = 'Connect')
            : (itemoflist.Status = 'Disconnect');
        }
        return itemoflist;
      });
      setlist([...newArr]);
    };

    return (
      <View style={styles.ListWrapper}>
        <View style={styles.subListWrapper}>
          <View style={styles.imageContainer}>
            <item.Image
              color={Colors.white}
              width={responsiveFontSize(7)}
              height={responsiveFontSize(7)}
            />
          </View>

          <MiddleText
            style={styles.name}
            textTransform={'uppercase'}
            text={item.name}
            size={1.5}
            isBold
            left
          />
        </View>
        <View style={styles.detailWrapper}>
          {item.Status !== 'Connect' ? (
            <View style={styles.buttonWrapper}>
              <TouchableOpacity onPress={onPress}>
                <MiddleText
                  style={styles.status}
                  text={item.Status}
                  size={1.5}
                  isBold
                />
              </TouchableOpacity>
              <MiddleText
                textTransform={'capitalize'}
                style={styles.userName}
                text={item.username}
                size={1.3}
                isBold
              />
              <MiddleText
                textTransform={'lowercase'}
                style={styles.email}
                text={item.email}
                size={1.3}
                isBold
              />
            </View>
          ) : (
            <TouchableOpacity
              onPress={onPress}
              style={[styles.statusWrapper, styles.buttonWrapper]}>
              <MiddleText
                style={styles.connectStatus}
                text={item.Status}
                size={1.5}
                isBold
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Connected Accounts'}
        onBackPress={navigation.goBack}
      />

      <MiddleText size={2.3} isBold text={'Social networks & email'} />

      {connectedsocialaccounts.loading ? (
        <Loader loading={true} />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollView}
          showsVerticalScrollIndicator={false}>
          {list.map(renderItem)}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  scrollView: {
    marginTop: '10%',
    marginHorizontal: '5%',
    ...LISTPADDINGBOTTOM,
  },

  imageContainer: {
    marginVertical: '12%',
  },

  ListWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 30,
  },
  subListWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  name: {textAlign: 'center'},
  detailWrapper: {
    flex: 3,

    alignItems: 'flex-start',
  },
  buttonWrapper: {
    marginLeft: '15%',
    alignItems: 'flex-start',
  },
  status: {color: Colors.primaryButton, fontFamily: Fonts.bold},
  userName: {marginTop: '10%'},
  email: {marginTop: 0},
  connectStatus: {fontFamily: Fonts.bold},
  statusWrapper: {opacity: 0.5},
});

export default Setting;
