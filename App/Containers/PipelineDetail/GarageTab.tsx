import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  CarDescription,
  GarageVehicleChanger,
  Loader,
  PipeLineGarageSteps,
} from '../../Components';
import PipelineLineDetailsLoader from '../../Components/Loader/PipelineLineDetailsLoader';
import {PIPELINE, PipeLineType, UserRole} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import EmptyPipeLine from './EmptyPipeLine';
export interface Props {
  navigation?: any;
}
const MuverPipeLineGarage: React.FC<Props> = ({navigation}) => {
  /////////////CONSTANTS/////////
  const dispatch = useDispatch();
  const [focus, setFocus] = useState(false);
  const [loader, setLoader] = useState(true);
  const [shouldRender, setShouldRender]: any = useState(false);
  const pipeLineOverViewDetails = useSelector(
    (state: IState) => state?.pipeline?.pipeLineOverViewDetails
  );
  const setSelectedMemberPipelineType = useSelector(
    (state: IState) => state?.pipeline.setSelectedMemberPipeline?.type
  );
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );
  const userRoleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const index = useSelector((state: IState) =>
    state.pipeline.selectedIndex === 0 && __DEV__
      ? 0
      : state.pipeline.selectedIndex
  );
  const filter = {
    filterType:
      userRoleId === UserRole?.venddor
        ? PIPELINE.MUVER
        : setSelectedMemberPipelineType === 'pool'
        ? PIPELINE.VENDEEPOOLTAB
        : setSelectedMemberPipelineType === 'venddor'
        ? PIPELINE.VENDORTAB
        : PIPELINE.MEMBERTAB,
    pipeLineId: selectedPipelineMember?.id,
    InProcessGarage: false,
    vehicleForNotification: selectedPipelineMember?.vehicleForNotification,
    profilePicture: selectedPipelineMember?.profilePicture,
    imageUrl: selectedPipelineMember?.imageUrl,
  };
  const [renderBottom, setRenderBottom] = useState(false);
  /////////////USEEFFECTS/////////

  useEffect(() => {
    dispatch(PipeLineActions.pipeLineOverViewDetailsRequest(filter, onSuccess));
  }, [selectedPipelineMember?.id]);
  useEffect(() => {
    dispatch(
      PipeLineActions.setSelectedPipeLine(
        pipeLineOverViewDetails?.data?.pipeLineGarageList[index]
      )
    );
  }, [index, pipeLineOverViewDetails?.data, focus]);

  useEffect(() => {
    setRenderBottom(false);
    if (shouldRender) {
      const timeoutId = setTimeout(() => setRenderBottom(true), 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [index]);

  ////////////GET FIRST TIME DATA///////

  /////////////FUNCTIONS/////////

  /**
   * Function used to get Pipelie item data
   */

  const onSuccess = () => {
    setLoader(false);
  };
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', onfocus);
    return unsubscribe;
  }, [pipeLineOverViewDetails, index]);

  const onfocus = () => {
    if (pipeLineOverViewDetails?.data?.pipeLineGarageList.length) {
      dispatch(
        PipeLineActions.setSelectedPipeLine(
          pipeLineOverViewDetails?.data?.pipeLineGarageList[index]
        )
      );
    } else {
      dispatch(PipeLineActions.setSelectedPipeLine({}));
    }
  };
  const onScroll = (event: any) => {
    setShouldRender(event?.nativeEvent?.contentOffset?.y > 220);
    setTimeout(() => {
      setRenderBottom(true);
    }, 1000);
  };

  /////////////MAIN RENDER/////////
  return (
    <View style={styles.mainContainer}>
      {pipeLineOverViewDetails?.loading && loader ? (
        <PipelineLineDetailsLoader style={styles.loader} />
      ) : (
        <ScrollView
          style={styles.container}
          onScroll={onScroll}
          disableScrollViewPanResponder={true}
          stickyHeaderIndices={[0]}
          keyboardShouldPersistTaps={'handled'}>
          {pipeLineOverViewDetails?.data?.pipeLineGarageList?.length ? (
            <GarageVehicleChanger
              type={'garage'}
              index={index}
              dealStatus={
                pipeLineOverViewDetails?.data?.pipeLineGarageList?.length
                  ? pipeLineOverViewDetails?.data?.pipeLineGarageList[index]
                      ?.pipeLineDealStatus
                  : []
              }
              list={pipeLineOverViewDetails?.data?.pipeLineGarageList}
            />
          ) : null}
          {!pipeLineOverViewDetails?.data?.pipeLineGarageList?.length ? (
            <EmptyPipeLine />
          ) : (
            <>
              <CarDescription
                city={pipeLineOverViewDetails?.data?.member?.userAddress?.city}
                type={PipeLineType.Garage}
                item={
                  pipeLineOverViewDetails?.data?.pipeLineGarageList?.length
                    ? pipeLineOverViewDetails?.data?.pipeLineGarageList[index]
                    : []
                }
              />
              {renderBottom &&
              pipeLineOverViewDetails?.data?.pipeLineGarageList.length ? (
                <PipeLineGarageSteps
                  length={
                    pipeLineOverViewDetails?.data?.pipeLineGarageList?.length
                  }
                  loading={setLoader}
                  renderBottom={setRenderBottom}
                  navigation={navigation}
                  apiPayload={{index: index, step: 1}}
                  filter={filter}
                  userRoleId={userRoleId}
                  item={
                    pipeLineOverViewDetails?.data?.pipeLineGarageList?.length
                      ? pipeLineOverViewDetails?.data?.pipeLineGarageList[index]
                      : []
                  }
                />
              ) : (
                <Loader loading={true} style={styles.loaderBottom} />
              )}
            </>
          )}
        </ScrollView>
      )}
    </View>
  );
};

/////////////STYLES/////////

const styles = StyleSheet.create({
  mainContainer: {backgroundColor: Colors.primary, flex: 1},
  container: {
    backgroundColor: Colors.primary,
    ...LISTPADDINGBOTTOM,
  },

  loader: {
    backgroundColor: Colors.primaryBgColor,
  },
  loaderBottom: {height: responsiveHeight(50)},
});

export default MuverPipeLineGarage;
