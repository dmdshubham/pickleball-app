package com.pickleballgamemaker

import android.content.Intent
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import com.b8ne.RNPusherPushNotifications.NotificationsMessagingService
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import io.branch.rnbranch.RNBranchModule


class MainActivity : ReactActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        setTheme(R.style.SplashTheme)

        super.onCreate(null)

        // Switch to your AppTheme after a delay or once your app has initialized
        Handler(Looper.getMainLooper()).postDelayed({
            setTheme(R.style.AppTheme)  // Switch to the main theme after the splash
        }, 2000)
    }

 /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "pbgo_app"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
    override fun createReactActivityDelegate(): ReactActivityDelegate =
        DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

    override fun onStart() {
        super.onStart()
        RNBranchModule.initSession(getIntent().getData(), this)
        val reactInstanceManager = reactNativeHost.reactInstanceManager
        NotificationsMessagingService.read(reactInstanceManager, this)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        val reactInstanceManager = reactNativeHost.reactInstanceManager
        NotificationsMessagingService.read(reactInstanceManager, this)
    }

}
