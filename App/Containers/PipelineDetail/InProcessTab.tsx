import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  CarDescription,
  GarageVehicleChanger,
  Loader,
  PipelineLineDetailsLoader,
} from '../../Components';
import {PIPELINE, PipeLineType, UserRole} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import EmptyPipeLine from './EmptyPipeLine';
import PipelineInProcessTab from './InprocessSteps/InProcessSteps';
export interface Props {
  navigation?: any;
}
const MuverPipeLineGarage: React.FC<Props> = ({navigation}) => {
  /////////////CONSTANTS/////////
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );
  const setSelectedMemberPipeline = useSelector(
    (state: IState) => state?.pipeline?.setSelectedMemberPipeline
  );
  const userRoleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const [focus, setFocus] = useState(false);

  const filter = {
    filterType:
      userRoleId === UserRole?.venddor
        ? PIPELINE.MUVER
        : setSelectedMemberPipeline?.type === 'pool'
        ? PIPELINE.VENDEEPOOLTAB
        : PIPELINE.VENDORTAB,
    pipeLineId: selectedPipelineMember?.id,
    InProcessGarage: true,
  };
  const dispatch = useDispatch();
  /////////////HOOKS/////////
  const [loader, setLoader] = useState(true);
  const index = useSelector((state: IState) =>
    state?.pipeline?.selectedIndexInprocess === 0 && __DEV__
      ? 0
      : state?.pipeline?.selectedIndexInprocess
  );

  const [renderBottom, setRenderBottom] = useState(false);
  /////////////USEEFFECTS/////////

  useEffect(() => {
    getData();
  }, []);
  useEffect(() => {
    dispatch(
      PipeLineActions.setSelectedPipeLine(
        pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList[index]
      )
    );
  }, [pipeLineDetailInProcess, index, focus]);
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', onfocus);
    return unsubscribe;
  }, [pipeLineDetailInProcess, index]);
  useEffect(() => {
    setRenderBottom(false);
    const timeoutId = setTimeout(() => setRenderBottom(true), 1000);
    return () => clearTimeout(timeoutId);
  }, [index]);
  const onfocus = () => {
    if (pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList.length) {
      dispatch(
        PipeLineActions.setSelectedPipeLine(
          pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList[index]
        )
      );
    } else {
      dispatch(PipeLineActions.setSelectedPipeLine({}));
    }
  };

  /**
   *Function usedfor getting initail data
   */
  const getData = () => {
    dispatch(PipeLineActions.getBankDetailsRequest());
    dispatch(PipeLineActions.pipeLineDetailInProcessRequest(filter, onSuccess));
  };

  const onSuccess = () => {
    setLoader(false);
  };

  const onScroll = () => {
    setRenderBottom(true);
  };
  /////////////MAIN RENDER/////////

  return pipeLineDetailInProcess.loading && loader ? (
    <PipelineLineDetailsLoader style={styles.loader} />
  ) : (
    <AvoideKeyBoard>
      <ScrollView
        style={styles.container}
        contentContainerStyle={LISTPADDINGBOTTOM}
        onScroll={onScroll}
        stickyHeaderIndices={[0]}
        keyboardShouldPersistTaps={'handled'}>
        {pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList?.length ? (
          <GarageVehicleChanger
            type={'inprocess'}
            index={index}
            dealStatus={
              pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList?.length
                ? pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList[
                    index
                  ]?.pipeLineDealStatus
                : []
            }
            list={pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList}
          />
        ) : null}

        {!pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList?.length ? (
          <EmptyPipeLine type={PipeLineType.InProcess} />
        ) : (
          <>
            <CarDescription
              city={pipeLineDetailInProcess?.data?.member?.userAddress?.city}
              type={PipeLineType.InProcess}
              item={
                pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList[
                  index
                ]
              }
            />
            {renderBottom && !pipeLineDetailInProcess.loading ? (
              <PipelineInProcessTab
                filter={filter}
                userRoleId={userRoleId}
                selectedPipelineMember={selectedPipelineMember}
                item={
                  pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList[
                    index
                  ]
                }
                length={
                  pipeLineDetailInProcess?.data?.inProcessPipeLineGarageList
                    .length
                }
                navigation={navigation}
              />
            ) : (
              <Loader loading={true} style={styles.loaderBottom} />
            )}
          </>
        )}
      </ScrollView>
    </AvoideKeyBoard>
  );
};
/////////////STYLES/////////
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flex: 1,
  },
  loader: {backgroundColor: Colors.primary},
  loaderBottom: {height: responsiveHeight(50)},
});
export default MuverPipeLineGarage;
