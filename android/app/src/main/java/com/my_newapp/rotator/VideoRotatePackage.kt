package com.my_newapp.rotator

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ViewManager

class VideoRotatePackage : ReactPackage {
    override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> = emptyList()

    override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> {
        return listOf(VideoRotateViewManager())
    }
}

// package com.my_newapp.rotator

// import com.facebook.react.ReactPackage
// import com.facebook.react.bridge.NativeModule
// import com.facebook.react.uimanager.ViewManager

// class VideoRotatePackage : ReactPackage {
//     override fun createNativeModules(reactContext: com.facebook.react.bridge.ReactApplicationContext)
//             : MutableList<NativeModule> = mutableListOf()

//     override fun createViewManagers(reactContext: com.facebook.react.bridge.ReactApplicationContext)
//             : MutableList<ViewManager<*, *>> =
//         mutableListOf(VideoRotateViewManager())
// }


// package com.my_newapp.rotator

// import com.facebook.react.ReactPackage
// import com.facebook.react.bridge.NativeModule
// import com.facebook.react.uimanager.ViewManager
// import android.app.Application

// class VideoRotatePackage : ReactPackage {
//     override fun createNativeModules(reactContext: com.facebook.react.bridge.ReactApplicationContext)
//             : MutableList<NativeModule> = mutableListOf()

//     override fun createViewManagers(reactContext: com.facebook.react.bridge.ReactApplicationContext)
//             : MutableList<ViewManager<*, *>> =
//         mutableListOf(VideoRotateViewManager())
// }



// package com.my_newapp.rotator

// import com.facebook.react.ReactPackage
// import com.facebook.react.bridge.NativeModule
// import com.facebook.react.bridge.ReactApplicationContext
// import com.facebook.react.uimanager.ViewManager

// class VideoRotatePackage : ReactPackage {

//     override fun createNativeModules(context: ReactApplicationContext): List<NativeModule> = emptyList()

//     override fun createViewManagers(context: ReactApplicationContext): List<ViewManager<*, *>> {
//         return listOf(VideoRotateViewManager())
//     }
// }

