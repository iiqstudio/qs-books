import {useEffect, useState} from 'react';
import {NativeModules, Platform} from 'react-native';
import {
  endConnection,
  finishTransaction,
  getProducts,
  getSubscriptions,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestPurchase,
  requestSubscription,
} from 'react-native-iap';
import API from '../api';

const {FabricUtils} = NativeModules;

export interface ProductInfo {
  productId?: string;
  type?: string;
}

interface IListeners {
  onPurchaseSuccess: () => void;
  onPurchaseError: (error: string) => void;
  productInfo: ProductInfo;
  start: boolean;
}

let currentSubscription = null;

function nativeLogsPurchases(transactionObj, finish) {
  let price =
    transactionObj.subscriptionOfferDetails[0].pricingPhases.pricingPhaseList[0]
      .priceAmountMicros + '';
  let priceForAddToCart =
    transactionObj.subscriptionOfferDetails[0].pricingPhases.pricingPhaseList[0]
      .priceAmountMicros /
      1000000 +
    '';
  let currency =
    transactionObj.subscriptionOfferDetails[0].pricingPhases.pricingPhaseList[0]
      .priceCurrencyCode + '';
  let itemName = transactionObj.name + '';
  let itemType = transactionObj.productType + '';
  let itemId = transactionObj.productId + '';

  // console.log('d7w3j4d: ', price, currency, itemName, itemType, itemId);

  // Call logAddToCart with finish=false
  if (finish) {
    // createEvent('Premium_ProPurchase_Success', {
    //     launch: AsyncStorage.getItem('launch'),
    //     productId: Purchases.getProductId(),
    //     price: newPrice,
    //     currency: currency,
    //     // where: where,
    // })
    console.log('--- send logPurchase ---');

    FabricUtils.logPurchase(
      price,
      currency,
      true,
      itemName,
      itemType,
      itemId,
      eventParams(),
    )
      .then(() => {
        console.log('LOG PURCHASE DONE');
      })
      .catch(err => {
        console.log('LOG PURCHASE ERR', err);
      });
  } else {
    // FabricUtils.logAddToCart("123", "RUB", "test", "sub", "gpt.test", eventParams())
    FabricUtils.logAddToCart(
      priceForAddToCart,
      currency,
      itemName,
      itemType,
      itemId,
      eventParams(),
    )
      .then(() => {
        console.log('LOG ADDTOCART DONE');
      })
      .catch(err => {
        console.log('LOG ADDTOCART ERR', err);
      });
  }
}

const eventParams = (p = {}) => {
  const params = {...p};
  // const launch = AsyncStorage.getItem('launch');
  // params.launch = '' + launch;
  return params;
};

const ShoppingController: React.FC<IListeners> = ({
  onPurchaseSuccess,
  onPurchaseError,
  productInfo,
  start,
}) => {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    console.log('FabricUtils => ', FabricUtils); // если null - не подключен модуль, если иное - все ок
    // FabricUtils.logAddToCart("123", "RUB", "test", "sub", "gpt.test", eventParams()) // пример отправки ивента и типов параметров и просмотр логов
    // .then(() => {
    //   console.log('LOG ADDTOCART DONE');
    // })
    // .catch(err => {
    //   console.log('LOG ADDTOCART ERR', err);
    // })
    initConnection()
      .then(connection => {
        console.log('d7w3j4d:canPurchase => ', connection);
        setConnected(!!connection);
      })
      .catch(error => {
        setConnected(false);
        onPurchaseError(`${error}`);
      });

    const UpdatedListener = purchaseUpdatedListener(async purchase => {
      const receipt = purchase.transactionReceipt;
      // console.log(
      //   'd7w3j4d:purchaseUpdatedListener - receipt:',
      //   receipt.productId,
      // );
      // const subscriptions = await getSubscriptions({skus: [receipt.productId]});
      // const subscription = subscriptions[0];
      // console.log(
      //   'd7w3j4d:purchaseUpdatedListener - subscription:',
      //   currentSubscription,
      // );
      if (!!receipt && !!currentSubscription) {
        try {
          const result = await API.purchase({
            receipt: receipt,
            device_id: 'bla-bla-bla',
          });

          console.log('result:', result);
          if (result.is_pro) {
            console.log('caling finishTransaction()');
            finishTransaction({purchase, isConsumable: false})
              .then(res => {
                onPurchaseSuccess(currentSubscription);
                nativeLogsPurchases(currentSubscription, true);
                return;
              })
              .catch(err => {
                const ignore = ['E_UNKNOWN', 'E_USER_CANCELLED'];
                if (ignore.includes(err.code)) return;

                onPurchaseError(`${err}`);
                return;
              });
          } else {
            onPurchaseError('User is not became pro');
          }
        } catch (error) {
          // Callback an error
          console.log('d7w3j4d:purchaseUpdatedListener error', error);
          onPurchaseError(`${error}`);
        }
      }
    });

    const ErrorListener = purchaseErrorListener(error => {
      onPurchaseError(`${error}`);
    });

    return () => {
      UpdatedListener.remove();
      ErrorListener.remove();
      endConnection();
    };
  }, []);

  useEffect(() => {
    if (start && connected && productInfo.productId && productInfo.type) {
      initiatePurchase(productInfo);
    }
  }, [start, productInfo, connected]);

  const initiatePurchase = async ({productId, type}: ProductInfo) => {
    console.log(`Initiating purchase ${productId} ${type} ${start}`);
    if (!productId || !type) return;
    try {
      if (type === 'subscription') {
        const subscriptions = await getSubscriptions({skus: [productId]});
        if (subscriptions.length > 0) {
          //@ts-ignore
          const offerToken =
            Platform.OS === 'android' &&
            subscriptions[0].subscriptionOfferDetails[0].offerToken;

          console.log(JSON.stringify(subscriptions[0]));
          currentSubscription = subscriptions[0];
          nativeLogsPurchases(subscriptions[0], false);
          await requestSubscription({
            sku: [productId],
            ...(offerToken && {
              subscriptionOffers: [{sku: productId, offerToken}],
            }),
          });
        } else {
          onPurchaseError(`No skus founded :( `);
        }
      } else {
        const product = await getProducts({skus: [productId]});
        await requestPurchase({sku: productId});
      }
    } catch (error) {
      onPurchaseError(`${error}`);
    }
  };

  return null;
};

export default ShoppingController;
