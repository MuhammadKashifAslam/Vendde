import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Loader, MiddleText} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import PipeLineHeader from '../PipeLineHeader/PipeLineHeader';
const LINE_HEIGHT = responsiveHeight(4.5);
const BankDetails = ({closeModal}) => {
  const confirmUserPassword = useSelector(
    (state: IState) => state?.user?.confirmUserPassword
  );

  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );

  const block1 = () => {
    return (
      <View style={styles?.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>Bank</Text>
          <Text style={styles.smallText}>Transit #</Text>
          <Text style={styles.smallText}>Account Type</Text>
          <Text style={styles.smallText}>Account Number</Text>
          <Text style={styles.smallText}>Account Balance</Text>
        </View>
        <View style={styles.middleView}>
          <Text numberOfLines={1} style={styles.textInput}>
            Toronto Dominion
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            003434
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            Checking
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            NA1234567
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $2,129.89
          </Text>
        </View>
      </View>
    );
  };
  const block2 = () => {
    return (
      <View style={styles?.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>Subway</Text>
          <Text style={styles.smallText}>IKEA</Text>
          <Text style={styles.smallText}>Dollarama</Text>
          <Text style={styles.smallText}>Subway</Text>
          <Text style={styles.smallText}>Subway</Text>
          <Text style={styles.smallText}>Subway</Text>
          <Text style={styles.smallText}>IKEA</Text>
          <Text style={styles.smallText}>Dollarama</Text>
          <Text style={styles.smallText}>Subway</Text>
          <Text style={styles.smallText}>Subway</Text>
        </View>
        <View style={[styles.middleView]}>
          <Text numberOfLines={1} style={styles.textInput}>
            $8.89456
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            -$63.54464
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $7.284646
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $8.894646
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $8.89464
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $8.894646
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $63.54464
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $13.4854
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $8.8977
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            $8.8944
          </Text>
        </View>
      </View>
    );
  };
  const onPressBackModal = () => {
    closeModal();
  };
  return (
    <View style={styles.container}>
      <Loader loading={confirmUserPassword.loading} fullScreen />
      <PipeLineHeader
        style={styles?.headerStyle}
        onBackPress={onPressBackModal}
        imageStyle={styles?.image}
        item={selectedPipelineMember}
        title={'Scarlett Johanson'}
        subTitle={'Montreal, QC'}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <MiddleText
          isBold
          size={1.6}
          text={'Bank Details'}
          style={styles.styleOfDropOfCenter}
        />
        {block1()}

        <MiddleText
          isBold
          size={1.6}
          text={'Recent Transactions'}
          style={styles.recentTransaction}
        />
        {block2()}

        <View style={styles?.lastView} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.optionsView,
    flex: 1,
  },
  image: {
    marginRight: 0,
  },
  leftView: {
    width: '35%',
    marginLeft: responsiveWidth(2),
  },
  lastView: {
    marginTop: responsiveHeight(3),
  },
  headerStyle: {
    backgroundColor: Colors.optionsView,
    bottom: responsiveHeight(2),
    width: responsiveWidth(95),
    alignSelf: 'center',
  },
  textInput: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    color: Colors.white,
    lineHeight: LINE_HEIGHT,
    alignSelf: 'center',
  },
  smallText: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    lineHeight: LINE_HEIGHT,
    fontFamily: Fonts.regular,
  },
  recentTransaction: {
    color: Colors.white,
    marginTop: responsiveHeight(8),
    fontSize: FONT_SIZE.x1Large,
    alignSelf: 'center',
  },
  styleOfDropOfCenter: {
    color: Colors.white,
    marginTop: responsiveHeight(5),
    fontSize: FONT_SIZE.x1Large,
    alignSelf: 'center',
  },
  blockContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: responsiveHeight(2),
  },
  middleView: {
    paddingHorizontal: '2%',
    paddingBottom: '1%',
    ...BORDERRADIUS,
    textAlign: 'center',
  },
});

export default BankDetails;
