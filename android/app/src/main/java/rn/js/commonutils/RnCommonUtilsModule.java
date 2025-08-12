package rn.js.commonutils;

import android.preference.PreferenceManager;
import rn.js.templates.RnModule;
import rn.js.RnMap;

import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;

import android.os.Bundle;
import android.app.Activity;
import android.app.Application;
import android.view.WindowManager;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.BroadcastReceiver;
import android.app.Application.ActivityLifecycleCallbacks;
import android.util.Log;

import java.util.Map;
import java.util.HashMap; 
import java.util.List;
import java.util.Arrays;
import java.util.Collections;
import java.io.File;
import java.io.InputStream;
import java.io.FileOutputStream;

import androidx.annotation.NonNull;
import java.io.IOException;

// import com.nipunru.nsfwdetector.NSFWDetector;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.util.Base64;

// import kotlin.Unit;
// import kotlin.jvm.functions.Function3;

import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;
import com.google.android.play.core.review.ReviewInfo;
import com.google.android.play.core.tasks.Task;

public class RnCommonUtilsModule extends RnModule {
    public RnCommonUtilsModule(ReactApplicationContext reactContext) {
        super(reactContext);
        mInstance = this;
    }
    protected static RnCommonUtilsModule mInstance;
    @Override
    public Map<String, Object> getConstants() {
        final Map<String, Object> constants = new HashMap<>();
        constants.put("syncStorageSerial", PreferenceManager.getDefaultSharedPreferences( getReactApplicationContext() ).getString( "syncStorageSerial", "" ) );
        return constants;
    }
    @ReactMethod
    public void setSyncStorageSerial(String value, Promise p) {
        PreferenceManager.getDefaultSharedPreferences( getReactApplicationContext() ).edit().putString( "syncStorageSerial", value ).apply();
        p.resolve(null);
    }
    @ReactMethod
    public void loopback(String tag) {
        RnCommonUtilsModule.jsLog(tag, String.valueOf(System.currentTimeMillis()));
    }
    @ReactMethod
    public void crashApp(String msg) {
        throw new RuntimeException(msg);
    }
    @Override
    protected List<String> supportedEvents() {
        return Arrays.asList( "jslog", "phoneScreenState" );
    }
    @Override
    public String getName() {
        return "RnCommonUtils";
    }
    
    @ReactMethod
    public void preventSleep() {
        final Activity activity = getCurrentActivity();
        if (activity == null)
            return;
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                activity.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            }
        });
    }
    @ReactMethod
    public void allowSleep() {
        final Activity activity = getCurrentActivity();
        if (activity == null)
            return;
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                activity.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            }
        });
    }

    @ReactMethod
    public void preventScreenshots() {
        final Activity activity = getCurrentActivity();
        if (activity == null)
            return;
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                activity.getWindow().setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE);
            }
        });
    }
    @ReactMethod
    public void allowScreenshots() {
        final Activity activity = getCurrentActivity();
        if (activity == null)
            return;
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                activity.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
            }
        });
    }
    
    @ReactMethod
    public void getFileSize(String path, Promise p) {
        try {
            long size = new File( path ).length() / 1024;
            p.resolve((int) size);
        } catch(Throwable e) {
            p.reject(e);
        }
    }

    private String assetTempPath(String assetName) {
        return getCurrentActivity().getCacheDir() + "/" + assetName;
    }

    @ReactMethod
    public void getAssetPath(String assetName, Promise p) {
        try {
            String tmpPath = assetTempPath(assetName);
            File f = new File(tmpPath);
            if (!f.exists()) {
                InputStream is = getCurrentActivity().getAssets().open(assetName);
                int size = is.available();
                byte[] buffer = new byte[size];
                is.read(buffer);
                is.close();
                FileOutputStream fos = new FileOutputStream(f);
                fos.write(buffer);
                fos.close();
            }
            p.resolve(tmpPath);
        } catch(Throwable e) {
            p.reject(e);
        }
    }

    @ReactMethod
    public void releaseAssetPath(String assetName, Promise p) {
        try {
            String tmpPath = assetTempPath(assetName);
            File f = new File(tmpPath);
            f.delete();
            p.resolve(null);
        } catch(Throwable e) {
            p.reject(e);
        }
    }

    
    public static void jsLog(String tag, String value) {
        if (mInstance != null) {
            mInstance.dispatchEvent("jslog",
                RnMap.make()
                    .put("tag", tag)
                    .put("value", value)
            );
        }
    }
    public static void jsLog(String tag, RnMap value) {
        if (mInstance != null) {
            mInstance.dispatchEvent("jslog",
                RnMap.make()
                    .put("tag", tag)
                    .put("value", value)
            );
        }
    }

    @ReactMethod
    public void processImage(String base64, Promise p) {
        p.resolve(null);

        // Float confidenceThreshold = 0.7f;  //(Optional) Default is 0.7

        // final BitmapFactory.Options options = new BitmapFactory.Options();
        // options.inScaled = false; // No pre-scaling

        // byte[] decodedString = Base64.decode(base64, Base64.DEFAULT);
        // Bitmap bitmap = BitmapFactory.decodeByteArray(decodedString, 0, decodedString.length);

        // // NSFWDetector.INSTANCE.isNSFW(bitmap, confidenceThreshold, new Function3<Boolean, Float, Bitmap, Unit>() {
        // //     @Override
        // //     public Unit invoke(Boolean isNSFW, Float confidence, Bitmap image) {
        // //         String answer = "";
        // //         if (isNSFW) {
        // //             answer += "SAFE     confidence: " + confidence;
        // //         } else {
        // //             answer += "NOT safe confidence: " + confidence;
        // //         }
        // //         p.resolve(answer);
        // //         return null;
        // //     }
        // // });

        // NSFWDetector.INSTANCE.isNSFW(bitmap, confidenceThreshold, new Function3<String, Float, Bitmap, Unit>() {
        //     @Override
        //     public Unit invoke(String label, Float confidence, Bitmap image) {
        //         String answer = "";
        //         answer += label + "  --  " + confidence;
        //         // if (isNSFW) {
        //         //     answer += "SAFE     confidence: " + confidence;
        //         // } else {
        //         //     answer += "NOT safe confidence: " + confidence;
        //         // }
        //         p.resolve(answer);
        //         return null;
        //     }
        // });
    }

    /**
    * Show store review dialog.
    */
    @ReactMethod
    public void storeReview(Promise p) {
        Log.d("RnCommonUtils => ", "START");

        ReviewManager manager = ReviewManagerFactory.create(mReactContext);
        Task<ReviewInfo> request = manager.requestReviewFlow();
        Log.d("RnCommonUtils => ", "request");
        request.addOnCompleteListener(task -> {
            if (task.isSuccessful()) {
                Log.d("RnCommonUtils => ", "isSuccessful");
                // We can get the ReviewInfo object
                ReviewInfo reviewInfo = task.getResult();
                Activity activity = mReactContext.getCurrentActivity();
                Task<Void> flow = manager.launchReviewFlow(activity, reviewInfo);
                flow.addOnCompleteListener(flowTask -> {
                    // The flow has finished. The API does not indicate whether the user
                    // reviewed or not, or even whether the review dialog was shown. Thus, no
                    // matter the result, we continue our app flow.
                    p.resolve( null );
                });
            } else {
                Log.d("RnCommonUtils => ", "requestReviewFlow error");
                // There was some problem, continue regardless of the result.
                p.reject( "requestReviewFlow error" );
            }
        });
    }
}
