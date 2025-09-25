import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View} from 'react-native';

import {SwipperFlatlList} from '../../Components';
import {ProtectionPlanActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import AccessoriesDetail from '../SwipperFlatlList/AccessoriesDetail';

export interface Props {
  garageId: number;
  orderFunnelId: number;
  from: any;
}
const ProtectionPlans: React.FC<Props> = ({garageId, orderFunnelId}) => {
  const bundles = useSelector((state: IState) => state?.plans?.bundles);
  const products = useSelector((state: IState) => state?.plans?.products);
  const price = useSelector((state: IState) => state.plans.totalPrice);
  const accessoryPrice = useSelector(
    (state: IState) => state.plans.accessoriesTotalPrice
  );
  const accessoriesPrice = useSelector(
    (state: IState) => state.plans.accessoriesPrice
  );
  const count = useSelector((state: IState) => state?.plans?.count);
  const savedProtectionGarageId = useSelector(
    (state: IState) => state?.plans?.savedProtectionGarageId
  );
  const user = useSelector((state: IState) => state?.user?.user);
  const [payload, setPayload] = useState({
    garageId: garageId,
    OrderFunnelId: orderFunnelId,
    userId: user?.userId,
  });
  const dispatch = useDispatch();
  useEffect(() => {
    if (garageId && savedProtectionGarageId !== garageId) {
      dispatch(ProtectionPlanActions.getProtectionPlansRequest(payload));
    }
  }, [products]);
  return (
    <>
      {bundles?.length ? (
        <SwipperFlatlList
          title={'Protection Bundles'}
          description={
            'Choose the bundle protection that best suits your lifestyle'
          }
          type={'Bundles'}
          length={bundles?.length}
          list={bundles}
          price={price}
          accessoryPrice={accessoryPrice}
          count={count}
          accessoriesPrice={accessoriesPrice}
        />
      ) : null}
      {products?.length ? (
        <SwipperFlatlList
          title={'Protection & Accessories'}
          description={'Select as many as you’d like.'}
          type={'Products'}
          length={products?.length}
          list={products}
          price={price}
          accessoryPrice={accessoryPrice}
          count={count}
          accessoriesPrice={accessoriesPrice}
        />
      ) : null}
    </>
  );
};

export default ProtectionPlans;
