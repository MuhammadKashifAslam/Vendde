import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {PipeLineHeader, TabBarForPipelineDetail} from '../../Components';
import {MuverActions, PipeLineActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import ProfileInfo from '../../Containers/MyProfile/Info/ProfileInfo';
import {ROUTE} from '../../Navigation/RouteNames';
import {cloneDeep} from '../../Utilities';
export interface Props {
  navigation?: any;
}
const PipeLineGarage: React.FC<Props> = ({navigation}) => {
  const [isMemberProfileShow, setIsMemberProfileShow] = useState(false);
  const dispatch = useDispatch();
  const pipeLineOverViewDetails = useSelector(
    (state: IState) => state.pipeline.pipeLineOverViewDetails
  );
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state.pipeline.pipeLineDetailInProcess
  );
  const [isgarage, setIsgarage] = useState('');
  const [memberData, setMemberData] = useState({});

  /////////////CONSTANTS/////////

  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );

  /**
   * trigger listener when screen focused
   */
  useEffect(() => {
    var date2 = new Date(25 - 10 - 2023);
    // To calculate the time difference of two dates
    var remainingTime = date2.getTime() - new Date().getTime();
    // To calculate the no. of days between two date
    var remainingDays = remainingTime / (1000 * 3600 * 24);
    console.log(remainingDays);
    const unsubscribe = navigation.addListener('beforeRemove', changeIndex);
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (
      selectedPipelineMember?.funnelTypeId === 3 ||
      selectedPipelineMember?.funnelTypeId === 2
    ) {
      setMemberData(pipeLineOverViewDetails?.data?.member);
      setIsgarage('Garage');
    } else {
      setMemberData(pipeLineDetailInProcess?.data?.member);
      setIsgarage('Filter');
    }
  }, [pipeLineOverViewDetails, pipeLineDetailInProcess]);

  /////////////FUNCTIONS/////////

  /**
   * move deal to 1st index
   */
  const changeIndex = () => {
    dispatch(PipeLineActions.clearPipeLineDetail());
    dispatch(PipeLineActions.setSelectedPipeLine(0));
  };
  const MemberProfileShow = () => {
    setIsMemberProfileShow(true);
  };
  const onSaveChangesForReview = (data) => {
    if (data) {
      let newpayload =
        isgarage === 'Garage'
          ? cloneDeep(pipeLineOverViewDetails?.data?.member)
          : cloneDeep(pipeLineDetailInProcess?.data?.member);
      newpayload.isReviewGivenByCurrentUser = true;
      newpayload.averageRating = memberData?.averageRating
        ? (data?.rating + memberData?.averageRating) / 2
        : data?.rating;
      dispatch(MuverActions.isEditReviewsRequest(data, isgarage, newpayload));
    }
  };

  /////////////MAIN RENDER/////////
  return (
    <View style={styles.container}>
      {isMemberProfileShow ? (
        <ProfileInfo
          isFromPipeLine
          navigation={navigation}
          From={ROUTE.ASSOCIATEDMEMBERDETAIL}
          from={'PipeLine'}
          previousData={memberData}
          onSaveChangeForReview={onSaveChangesForReview}
        />
      ) : (
        <View style={styles.container}>
          <PipeLineHeader
            item={selectedPipelineMember}
            onBackPress={navigation.goBack}
            MemberProfileShow={MemberProfileShow}
          />
          <TabBarForPipelineDetail />
        </View>
      )}
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primaryBorderColor,
    flex: 1,
  },
});

export default PipeLineGarage;
