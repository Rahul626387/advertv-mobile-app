package com.my_newapp.rotator

import android.widget.FrameLayout
// import android.height.FrameLayout
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.annotations.ReactProp

class VideoRotateViewManager : SimpleViewManager<FrameLayout>() {

    override fun getName(): String = "VideoRotateView"

    override fun createViewInstance(reactContext: ThemedReactContext): FrameLayout {
        // Return a wrapper that hosts RotatablePlayerView as its child
        val wrapper = FrameLayout(reactContext)
        val playerView = RotatablePlayerView(reactContext)
        wrapper.addView(playerView, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
        return wrapper
    }

    // helper to get the inner RotatablePlayerView
    private fun getPlayerView(parent: FrameLayout): RotatablePlayerView? {
        val child = parent.getChildAt(0)
        return if (child is RotatablePlayerView) child else null
    }

    @ReactProp(name = "source")
    fun setSource(parent: FrameLayout, uri: String?) {
        getPlayerView(parent)?.setSource(uri)
    }

    @ReactProp(name = "rotate", defaultFloat = 0f)
    fun setRotate(parent: FrameLayout, angle: Float) {
        getPlayerView(parent)?.setRotate(angle)
    }

    @ReactProp(name = "autoplay", defaultBoolean = true)
    fun setAutoPlay(parent: FrameLayout, flag: Boolean) {
        getPlayerView(parent)?.setAutoPlay(flag)
    }

    @ReactProp(name = "repeat", defaultBoolean = false)
    fun setRepeat(parent: FrameLayout, flag: Boolean) {
        getPlayerView(parent)?.setRepeat(flag)
    }

    // ⭐ ADDING resizeMode PROPERLY
    // @ReactProp(name = "resizeMode")
    // fun setResizeMode(parent: FrameLayout, mode: String?) {
    //     if (mode != null) {
    //         getPlayerView(parent)?.setResizeMode(mode)
    //     }
    // }

    // cleanup if needed (optional)
    override fun onDropViewInstance(view: FrameLayout) {
        getPlayerView(view)?.release()
        super.onDropViewInstance(view)
    }
}


// new code children comp start

// package com.my_newapp.rotator

// import android.view.View
// import android.widget.FrameLayout
// import com.facebook.react.uimanager.ThemedReactContext
// import com.facebook.react.uimanager.ViewGroupManager
// import com.facebook.react.uimanager.annotations.ReactProp

// class VideoRotateViewManager : ViewGroupManager<FrameLayout>() {

//     override fun getName(): String = "VideoRotateView"

//     override fun createViewInstance(reactContext: ThemedReactContext): FrameLayout {
//         val wrapper = FrameLayout(reactContext)
//         val playerView = RotatablePlayerView(reactContext)

//         wrapper.addView(
//             playerView,
//             FrameLayout.LayoutParams(
//                 FrameLayout.LayoutParams.MATCH_PARENT,
//                 FrameLayout.LayoutParams.MATCH_PARENT
//             )
//         )
//         return wrapper
//     }

//     private fun getPlayerView(parent: FrameLayout): RotatablePlayerView? {
//         val child = parent.getChildAt(0)
//         return if (child is RotatablePlayerView) child else null
//     }

//     // ----- Props ---------
//     @ReactProp(name = "source")
//     fun setSource(parent: FrameLayout, uri: String?) {
//         getPlayerView(parent)?.setSource(uri)
//     }

//     @ReactProp(name = "rotate", defaultFloat = 0f)
//     fun setRotate(parent: FrameLayout, angle: Float) {
//         getPlayerView(parent)?.setRotate(angle)
//     }

//     @ReactProp(name = "autoplay", defaultBoolean = true)
//     fun setAutoPlay(parent: FrameLayout, flag: Boolean) {
//         getPlayerView(parent)?.setAutoPlay(flag)
//     }

//     @ReactProp(name = "repeat", defaultBoolean = false)
//     fun setRepeat(parent: FrameLayout, flag: Boolean) {
//         getPlayerView(parent)?.setRepeat(flag)
//     }

//     // -------------------------------
//     // ⭐ Required for RN children ⭐
//     // -------------------------------
//     override fun addView(parent: FrameLayout, child: View, index: Int) {
//         parent.addView(child, index)
//     }

//     override fun getChildCount(parent: FrameLayout): Int {
//         return parent.childCount
//     }

//     override fun getChildAt(parent: FrameLayout, index: Int): View? {
//         return parent.getChildAt(index)
//     }

//     override fun removeViewAt(parent: FrameLayout, index: Int) {
//         parent.removeViewAt(index)
//     }

//     // Cleanup
//     override fun onDropViewInstance(view: FrameLayout) {
//         getPlayerView(view)?.release()
//         super.onDropViewInstance(view)
//     }
// }


// new code children comp start









// package com.yourapp.rotation

// import com.facebook.react.uimanager.SimpleViewManager
// import com.facebook.react.uimanager.ThemedReactContext
// import com.facebook.react.uimanager.annotations.ReactProp

// class VideoRotateViewManager : SimpleViewManager<VideoRotateView>() {

//     override fun getName(): String = "VideoRotateView"

//     override fun createViewInstance(reactContext: ThemedReactContext): VideoRotateView {
//         return VideoRotateView(reactContext)
//     }

//     @ReactProp(name = "rotate")
//     fun setRotate(view: VideoRotateView, angle: Float) {
//         view.setRotate(angle)
//     }
// }



// package com.my_newapp.rotator

// import com.facebook.react.uimanager.SimpleViewManager
// import com.facebook.react.uimanager.ThemedReactContext
// import com.facebook.react.uimanager.annotations.ReactProp

// class VideoRotateViewManager : SimpleViewManager<VideoRotateView>() {

//     override fun getName(): String = "VideoRotateView"

//     override fun createViewInstance(reactContext: ThemedReactContext): VideoRotateView {
//         return VideoRotateView(reactContext)
//     }

//     @ReactProp(name = "rotate")
//     fun setRotate(view: VideoRotateView, angle: Float) {
//         view.setRotate(angle)
//     }
// }


// package com.my_newapp.rotator

// import com.facebook.react.uimanager.SimpleViewManager
// import com.facebook.react.uimanager.ThemedReactContext
// import com.facebook.react.uimanager.annotations.ReactProp

// class VideoRotateViewManager : SimpleViewManager<RotatablePlayerView>() {

//     override fun getName(): String = "VideoRotateView"

//     override fun createViewInstance(reactContext: ThemedReactContext): RotatablePlayerView {
//         return RotatablePlayerView(reactContext)
//     }

//     @ReactProp(name = "rotate")
//     fun setRotate(view: RotatablePlayerView, angle: Float) {
//         view.setRotate(angle)
//     }

//     // @ReactProp(name = "videoUrl")
//     // fun setVideoUrl(view: RotatablePlayerView, url: String?) {
//     //     url?.let { view.setVideoUrl(it) }
//     // }
// }

// 12

// package com.my_newapp.rotator

// import com.facebook.react.uimanager.SimpleViewManager
// import com.facebook.react.uimanager.ThemedReactContext
// import com.facebook.react.uimanager.annotations.ReactProp

// class VideoRotateViewManager : SimpleViewManager<RotatablePlayerView>() {

//     override fun getName(): String = "VideoRotateView"

//     override fun createViewInstance(reactContext: ThemedReactContext): RotatablePlayerView {
//         return RotatablePlayerView(reactContext)
//     }

//     @ReactProp(name = "rotate")
//     fun setRotate(view: RotatablePlayerView, angle: Float) {
//         view.setRotationAngle(angle)
//     }
// }


// package com.my_newapp.rotator

// import android.view.View
// import com.facebook.react.uimanager.ViewGroupManager
// import com.facebook.react.uimanager.ThemedReactContext
// import com.facebook.react.uimanager.annotations.ReactProp

// class VideoRotateViewManager : ViewGroupManager<RotatablePlayerView>() {

//     override fun getName(): String = "VideoRotateView"

//     override fun createViewInstance(reactContext: ThemedReactContext): RotatablePlayerView {
//         return RotatablePlayerView(reactContext)
//     }

//     @ReactProp(name = "rotate")
//     fun setRotate(view: RotatablePlayerView, angle: Float) {
//         view.rotation = angle
//     }

//     // --- Required for children ---
//     override fun addView(parent: RotatablePlayerView, child: View, index: Int) {
//         parent.addView(child, index)
//     }

//     override fun getChildCount(parent: RotatablePlayerView): Int {
//         return parent.childCount
//     }

//     override fun getChildAt(parent: RotatablePlayerView, index: Int): View? {
//         return parent.getChildAt(index)
//     }

//     override fun removeViewAt(parent: RotatablePlayerView, index: Int) {
//         parent.removeViewAt(index)
//     }
// }







// new code 

// package com.my_newapp.rotator

// import android.widget.FrameLayout
// import com.facebook.react.uimanager.SimpleViewManager
// import com.facebook.react.uimanager.ThemedReactContext
// import com.facebook.react.uimanager.annotations.ReactProp

// class VideoRotateViewManager : SimpleViewManager<FrameLayout>() {

//     override fun getName(): String = "VideoRotateView"

//     override fun createViewInstance(context: ThemedReactContext): FrameLayout {
//         val wrapper = FrameLayout(context)
//         val playerView = RotatablePlayerView(context)
//         wrapper.addView(playerView, FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT)
//         return wrapper
//     }

//     private fun getPlayerView(parent: FrameLayout): RotatablePlayerView? {
//         return parent.getChildAt(0) as? RotatablePlayerView
//     }

//     @ReactProp(name = "source")
//     fun setSource(parent: FrameLayout, uri: String?) {
//         getPlayerView(parent)?.setSource(uri)
//     }

//     @ReactProp(name = "rotate", defaultFloat = 0f)
//     fun setRotate(parent: FrameLayout, angle: Float) {
//         getPlayerView(parent)?.setRotate(angle)
//     }

//     @ReactProp(name = "autoplay", defaultBoolean = true)
//     fun setAutoPlay(parent: FrameLayout, flag: Boolean) {
//         getPlayerView(parent)?.setAutoPlay(flag)
//     }

//     @ReactProp(name = "repeat", defaultBoolean = false)
//     fun setRepeat(parent: FrameLayout, flag: Boolean) {
//         getPlayerView(parent)?.setRepeat(flag)
//     }

//     // // NEW resizeMode prop
//     @ReactProp(name = "resizeMode")
//     fun setResizeMode(parent: FrameLayout, mode: String?) {
//         val player = getPlayerView(parent)
//         when (mode) {
//             "contain" -> player?.setResizeMode(0)
//             "cover"   -> player?.setResizeMode(1)
//             "stretch" -> player?.setResizeMode(2)
//             else      -> player?.setResizeMode(0)
//         }
//     }

//     override fun onDropViewInstance(view: FrameLayout) {
//         getPlayerView(view)?.release()
//         super.onDropViewInstance(view)
//     }
// }
