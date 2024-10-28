package com.pickleballgo

import android.os.Bundle
import android.os.Handler
import android.os.Looper

import android.content.Intent
import android.util.Log
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import io.branch.referral.Branch
import io.branch.referral.Branch.BranchReferralInitListener
import io.branch.referral.BranchError
import io.branch.rnbranch.RNBranchModule
import org.json.JSONObject


class MainActivity : ReactActivity() {

  var branchReferralInitListener: BranchReferralInitListener = BranchReferralInitListener { referringParams: JSONObject?, error: BranchError? ->
    if (error == null) {
      // Handle deep link data
    } else {
      Log.e("BranchError", error.message)
    }
  }

  override fun onCreate(savedInstanceState: Bundle?) {
        setTheme(R.style.SplashTheme)
        super.onCreate(savedInstanceState)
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
  }

  override fun onNewIntent(intent: Intent?) {
    super.onNewIntent(intent)
    setIntent(intent)
    RNBranchModule.reInitSession(this)
  }

  object branchListener : BranchReferralInitListener {
    override fun onInitFinished(referringParams: JSONObject?, error: BranchError?) {
        if (error == null) {
            Log.i("BRANCH SDK", referringParams.toString())
            // Retrieve deeplink keys from 'referringParams' and evaluate the values to determine where to route the user
            // Check '+clicked_branch_link' before deciding whether to use your Branch routing logic
        } else {
            Log.e("BRANCH SDK", error.message)
        }
    }
  }
}
