import React from 'react';
import {StyleSheet, View} from 'react-native';

import {navigation} from '../../Constants';
import ProfileInfo from '../../Containers/MyProfile/Info/ProfileInfo';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';

interface Props {}

const AssociatedMemberDetail: React.FC<Props> = ({route}) => {
  const data = route?.params?.data;
  return (
    <View style={styles.container}>
      {data ? (
        <ProfileInfo
          navigation={navigation}
          From={ROUTE.ASSOCIATEDMEMBERDETAIL}
          previousData={data}
          isFromVenddorViewProfile={true}
        />
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.interestedMemberButton,
  },
});

export default AssociatedMemberDetail;
