import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Button, Row, Loader} from '../../../Components';
import {FONT_SIZE, UserRole} from '../../../Constants';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
export interface Props {
  initialStatus?: any;
  selectedGarageItem?: any;
  pendingList1?: any;
  modifyDeal?: any;
  user?: any;
}
const StepComponent: React.FC<Props> = ({
  initialStatus,
  selectedGarageItem,
  pendingList1,
  modifyDeal,
  user,
}) => {
  const addUpdatePipelineDealStatus = useSelector(
    (state: IState) => state?.pipeline?.addUpdatePipelineDealStatus
  );
  const renderItem = (item: any, index: any) => {
    return (
      <Row
        key={index}
        isDolar={item?.isDolar}
        isPercentage={item?.isPercentage}
        height={4}
        text={item?.heading}
        priceValue={item?.value}
      />
    );
  };
  const Pending = () => {
    return (
      <View style={styles.flatListContainer}>
        {pendingList1.map(renderItem)}
      </View>
    );
  };

  /////////////MAIN RENDER/////////
  return (
    <View style={{backgroundColor: Colors.primary}}>
      <Pending />
      {user?.roleId === UserRole?.venddor && (
        <View style={styles.btnView}>
          {!addUpdatePipelineDealStatus.loading ? (
            <Button
              disabled={initialStatus >= 3 ? true : false}
              onPress={() => modifyDeal(selectedGarageItem)}
              title={'Modify Deal'}
              style={[
                styles.modify,
                {
                  backgroundColor:
                    initialStatus >= 3
                      ? Colors.primaryBorderColor
                      : Colors.primaryButton,
                },
              ]}
            />
          ) : (
            <Loader loading={true} />
          )}
        </View>
      )}
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveHeight(10),
    borderColor: Colors.primary,
  },
  flatListContainer: {
    paddingVertical: responsiveHeight(5),
    backgroundColor: Colors.primary,
  },
  btnView: {
    height: responsiveHeight(20),
  },
  modify: {
    margin: responsiveHeight(2),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(5),
    height: responsiveHeight(7),
  },
  button: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    backgroundColor: Colors.primaryButton,
  },
  flatList: {
    paddingVertical: responsiveHeight(5),
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginHorizontal: responsiveWidth(6),
    width: responsiveWidth(60),
  },
  btn: {
    width: responsiveWidth(93),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginBottom: responsiveHeight(5),
    height: responsiveHeight(10),
  },
  unlock: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    marginBottom: responsiveHeight(5),
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    marginLeft: responsiveWidth(1),
  },
});

export default StepComponent;
