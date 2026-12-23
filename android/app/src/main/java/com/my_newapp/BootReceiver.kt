// // package com.my_newapp

// // import android.content.BroadcastReceiver
// // import android.content.Context
// // import android.content.Intent
// // import android.util.Log

// // class BootReceiver : BroadcastReceiver() {

// //     override fun onReceive(context: Context, intent: Intent) {
// //         if (Intent.ACTION_BOOT_COMPLETED == intent.action) {

// //             Log.d("BootReceiver", "TV Boot Completed - Starting App")

// //             val launchIntent = context.packageManager
// //                 .getLaunchIntentForPackage(context.packageName)

// //             launchIntent?.apply {
// //                 addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
// //                 context.startActivity(this)
// //             }
// //         }
// //     }
// // }


// package com.my_newapp

// import android.content.BroadcastReceiver
// import android.content.Context
// import android.content.Intent

// class BootReceiver : BroadcastReceiver() {

//     override fun onReceive(context: Context, intent: Intent?) {
//         if (intent?.action == Intent.ACTION_BOOT_COMPLETED) {

//             val launchIntent = Intent(context, MainActivity::class.java)
//             launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)

//             context.startActivity(launchIntent)
//         }
//     }
// }




// package com.my_newapp

// import android.content.BroadcastReceiver
// import android.content.Context
// import android.content.Intent
// import android.util.Log

// class BootReceiver : BroadcastReceiver() {

//     override fun onReceive(context: Context, intent: Intent?) {

//         val action = intent?.action

//         if (
//             action == Intent.ACTION_BOOT_COMPLETED ||
//             action == "android.intent.action.QUICKBOOT_POWERON"
//         ) {

//             Log.d("TV_BOOT", "TV Boot Event Received")

//             val launchIntent =
//                 context.packageManager.getLaunchIntentForPackage(
//                     context.packageName
//                 )

//             if (launchIntent != null) {

//                 launchIntent.addFlags(
//                     Intent.FLAG_ACTIVITY_NEW_TASK or
//                     Intent.FLAG_ACTIVITY_CLEAR_TOP
//                 )

//                 try {
//                     context.startActivity(launchIntent)

//                     Log.d("TV_BOOT", "App Launch Requested")

//                 } catch (e: Exception) {

//                     Log.e("TV_BOOT", "App Launch Failed", e)
//                 }
//             }
//         }
//     }
// }



package com.my_newapp

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log

class BootReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent?) {

        val action = intent?.action

        if (
            action == Intent.ACTION_BOOT_COMPLETED ||
            action == "android.intent.action.QUICKBOOT_POWERON"
        ) {

            Log.d("TV_BOOT", "Android TV boot completed")

            try {

                val launchIntent =
                    context.packageManager.getLaunchIntentForPackage(
                        context.packageName
                    )

                if (launchIntent != null) {

                    launchIntent.addFlags(
                        Intent.FLAG_ACTIVITY_NEW_TASK or
                        Intent.FLAG_ACTIVITY_CLEAR_TOP
                    )

                    context.startActivity(launchIntent)

                    Log.d("TV_BOOT", "React Native App launch requested")

                } else {

                    Log.e("TV_BOOT", "Launch activity not found")
                }

            } catch (e: Exception) {

                Log.e("TV_BOOT", "Auto launch failed", e)
            }
        }
    }
}





// package com.my_newapp

// import android.content.BroadcastReceiver
// import android.content.Context
// import android.content.Intent

// class BootReceiver : BroadcastReceiver() {

//     override fun onReceive(context: Context, intent: Intent) {

//         if (
//             intent.action == Intent.ACTION_BOOT_COMPLETED ||
//             intent.action == Intent.ACTION_LOCKED_BOOT_COMPLETED
//         ) {
//             val launchIntent =
//                 context.packageManager.getLaunchIntentForPackage(
//                     context.packageName
//                 )

//             launchIntent?.addFlags(
//                 Intent.FLAG_ACTIVITY_NEW_TASK or
//                 Intent.FLAG_ACTIVITY_CLEAR_TOP
//             )

//             if (launchIntent != null) {
//                 context.startActivity(launchIntent)
//             }
//         }
//     }
// }
