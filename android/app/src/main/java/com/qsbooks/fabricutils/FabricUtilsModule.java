package offline.bible.ai.church.catholic.kjv.niv.audio.verse.fabricutils;

import java.util.Currency;
import java.math.BigDecimal;
import java.util.HashMap;

import android.os.Bundle;
import com.yandex.metrica.Revenue;
import com.yandex.metrica.YandexMetrica;
import rn.js.templates.RnModule;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.ReadableMapKeySetIterator;



public class FabricUtilsModule extends RnModule {

    public FabricUtilsModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }
    @Override
    public String getName() {
        return "FabricUtils";
    }
    @ReactMethod
    public void setUserIdentifier(String identifier, Promise p) {
        try {
            YandexMetrica.setUserProfileID( identifier );
            p.resolve(null);
        } catch (Exception e) {
            p.reject(e);
        }
    }
    @ReactMethod
    public void logEvent(String name, ReadableMap stringParams, Promise p) {
        try {
            ReadableMapKeySetIterator iterator = stringParams.keySetIterator();
            HashMap<String, Object> eventParams = new HashMap<>();
            while (iterator.hasNextKey()) {
                try {
                    String key = iterator.nextKey();
                    String param = stringParams.getString(key);
                    eventParams.put( key, param );
                } catch( Throwable e ) {
                    e.printStackTrace();
                }
            }
            YandexMetrica.reportEvent( name, eventParams );
            p.resolve(null);
        } catch (Throwable e) {
            p.reject(e);
        }
    }
    // @ReactMethod
    // public void logAddToCart(
    //     String price, String currency,
    //     String itemName, String itemType, String itemId,
    //     ReadableMap stringParams,
    //     Promise p
    // ) {
    //     try {
    //         ReadableMapKeySetIterator iterator = stringParams.keySetIterator();
    //         Bundle params = new Bundle();
    //         HashMap<String, Object> eventParams = new HashMap<>();
    //         while (iterator.hasNextKey()) {
    //             try {
    //                 String key = iterator.nextKey();
    //                 String param = stringParams.getString( key );
    //                 params.putString( key, param );
    //                 eventParams.put( key, param );
    //             } catch( Throwable e ) {
    //                 e.printStackTrace();
    //             }
    //         }

    //         eventParams.put( "item_name", itemName );
    //         eventParams.put( "price", price );
    //         eventParams.put( "currency", currency );
    //         eventParams.put( "item_id", itemId );
    //         eventParams.put( "item_type", itemType );
    //         YandexMetrica.reportEvent( "add_to_cart", eventParams );

    //         p.resolve(null);
    //     } catch (Throwable e) {
    //         p.reject(e);
    //     }
    // }
    // @ReactMethod
    // public void logPurchase(
    //     String price, String currencyString, boolean success,
    //     String itemName, String itemType, String itemId,
    //     ReadableMap stringParams,
    //     Promise p
    // ) {
    //     try {
    //         Currency currency = Currency.getInstance( currencyString );
    //         ReadableMapKeySetIterator iterator = stringParams.keySetIterator();
    //         Bundle params = new Bundle();
    //         while (iterator.hasNextKey()) {
    //             try {
    //                 String key = iterator.nextKey();
    //                 String param = stringParams.getString( key );
    //                 params.putString( key, param );
    //             } catch( Throwable e ) {
    //                 e.printStackTrace();
    //             }
    //         }

    //         YandexMetrica.reportRevenue( Revenue.newBuilderWithMicros( Long.parseLong( price ), currency ).withProductID( itemId ).build() );
    //         p.resolve(null);
    //     } catch (Throwable e) {
    //         p.reject(e);
    //     }
    // }
}