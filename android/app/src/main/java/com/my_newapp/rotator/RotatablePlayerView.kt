package com.my_newapp.rotator

import android.content.Context
import android.graphics.Matrix
import android.view.Surface
import android.view.TextureView
import android.view.ViewGroup
import android.widget.FrameLayout
import com.google.android.exoplayer2.ExoPlayer
import com.google.android.exoplayer2.MediaItem
import com.google.android.exoplayer2.ui.AspectRatioFrameLayout
import com.google.android.exoplayer2.util.Util
import com.google.android.exoplayer2.Player

class RotatablePlayerView(context: Context) : FrameLayout(context) {

    private val textureView: TextureView = TextureView(context)
    private var player: ExoPlayer? = null
    private var mediaUri: String? = null
    private var rotateAngle: Float = 0f
    private var repeat: Boolean = false
    private var autoPlay: Boolean = true
    private var resizeMode: String = "contain" // contain | cover
    // private var resizeMode: Int = AspectRatioFrameLayout.RESIZE_MODE_FIT

    var videoWidth = 0
    var videoHeight = 0

    init {
        // wrapper config
        clipChildren = false
        clipToPadding = false

        // add texture view as first child
        val lp = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
    //    add line 
        lp.width = ViewGroup.LayoutParams.MATCH_PARENT
        lp.height = ViewGroup.LayoutParams.MATCH_PARENT
        addView(textureView, lp)
    }

    fun setSource(uri: String?) {
        mediaUri = uri
        preparePlayerIfNeeded()
    }

    fun setAutoPlay(flag: Boolean) {
        autoPlay = flag
        player?.playWhenReady = autoPlay
    }

    fun setRepeat(flag: Boolean) {
        repeat = flag
        player?.repeatMode = if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
    }


     fun setRotate(angle: Float) {
        rotateAngle = angle
        applyRotation()
    }

     fun setResizeMode(mode: String) {
        resizeMode = mode ?: "contain"
        applyRotation()
    }
    // goodcode 
    //  private fun applyRotation() {

    //         val viewWidth = textureView.width.toFloat()
    //         val viewHeight = textureView.height.toFloat()
            

    //         if (viewWidth == 0f || viewHeight == 0f) return

    //         val matrix = Matrix()

    //         // Center pivot
    //             val px = viewWidth / 2f
    //             val py = viewHeight / 2f

    //         // 🔄 Rotation
    //         matrix.postRotate(rotateAngle, px, py)

    //         // 📐 Scale fix for 90 / 270 degree
    //         val isSwapped = rotateAngle == 90f || rotateAngle == 270f

    //         val scaleX: Float
    //         val scaleY: Float

    //         if (isSwapped) {
    //             val scale = if (resizeMode == "cover") {
    //                 maxOf(viewWidth / viewHeight, viewHeight / viewWidth)
    //             } 
    //             else {
    //                 minOf(viewWidth / viewHeight, viewHeight / viewWidth)
    //             }
    //             scaleX = scale
    //             scaleY = scale
    //         } else {
    //             scaleX = 1f
    //             scaleY = 1f
    //         }

    //         // val videoW = if (isSwapped) videoHeight.toFloat() else videoWidth.toFloat()
    //         // val videoH = if (isSwapped) videoWidth.toFloat() else videoHeight.toFloat()

    //         //     // ✅ CORRECT SCALE (NO ZOOM)
    //         // val scale = minOf(
    //         //     viewWidth / videoW,
    //         //     viewHeight / videoH
    //         // )

    //         matrix.postScale(scaleX, scaleY, px, py)

    //         textureView.setTransform(matrix)
    //         textureView.invalidate()
    // }

                    private fun applyRotation() {
                    val vw = textureView.width.toFloat()
                    val vh = textureView.height.toFloat()

                    if (vw == 0f || vh == 0f || videoWidth == 0 || videoHeight == 0) return

                    val matrix = Matrix()
                    val px = vw / 2f
                    val py = vh / 2f

                    // Rotate first
                    matrix.postRotate(rotateAngle, px, py)

                    val isPortraitVideo = videoHeight > videoWidth
                    val isRotated = rotateAngle == 90f || rotateAngle == 270f

                    val scaleX: Float
                    val scaleY: Float

                    // if (isPortraitVideo) {
                    //     if (!isRotated) {
                    //         // Portrait video normal
                    //         scaleX = 0.3f // 30% width
                    //         scaleY = 1f   // 100% height
                    //     } else {
                    //         // Portrait rotated
                    //         val videoW = videoHeight.toFloat()
                    //         val videoH = videoWidth.toFloat()
                    //         val scale = minOf(vw / videoW, vh / videoH)
                    //         scaleX = scale
                    //         scaleY = scale / 3
                            
                    //     }
                    // } else {
                    //     // Landscape video
                    //     val videoW = if (isRotated) videoHeight.toFloat() else videoWidth.toFloat()
                    //     val videoH = if (isRotated) videoWidth.toFloat() else videoHeight.toFloat()
                    //     val scale = minOf(vw / videoW, vh / videoH)
                    //     scaleX = scale
                    //     scaleY = scale
                    // }

                    if (isPortraitVideo) {

                            if (!isRotated) {
                                // Portrait video (normal)
                                scaleX = 0.3f   // 30% width
                                scaleY = 1f     // 100% height

                            } else {
                                // Portrait video (rotated 90 / 270)
                                val videoW = videoHeight.toFloat()
                                val videoH = videoWidth.toFloat()

                                val scale = if (resizeMode == "cover") {
                                    maxOf(vw / videoW, vh / videoH)
                                } else {
                                    minOf(vw / videoW, vh / videoH)
                                }

                                scaleX = scale
                                scaleY = scale / 3
                            }

                        } 
                        // else {
                        //     // Landscape video
                        //     val videoW = if (isRotated) videoHeight.toFloat() else videoWidth.toFloat()
                        //     val videoH = if (isRotated) videoWidth.toFloat() else videoHeight.toFloat()

                        //     val scale = if (resizeMode == "cover") {
                        //         maxOf(vw / videoW, vh / videoH)
                        //     } else {
                        //         minOf(vw / videoW, vh / videoH)
                        //     }

                        //     scaleX = scale
                        //     scaleY = scale
                        // }
                        else {
                            scaleX = 1f 
                            scaleY = 1f
                        }

                    matrix.postScale(scaleX,scaleY, px, py)
                    textureView.setTransform(matrix)
                    textureView.invalidate()
                }


   

    // goodcode end


     private fun preparePlayerIfNeeded() {
        if (player == null) {
            player = ExoPlayer.Builder(context).build()

                    player?.addListener(object : Player.Listener {

                    override fun onEvents(player: Player, events: Player.Events) {
                        if (events.contains(Player.EVENT_VIDEO_SIZE_CHANGED)) {
                            val size = player.videoSize
                            videoWidth = size.width
                            videoHeight = size.height
                            applyRotation()
                        }
                    }
                })

                // player?.addListener(object : Player.Listener {

                //     override fun onEvents(player: Player, events: Player.Events) {
                //         if (!events.contains(Player.EVENT_VIDEO_SIZE_CHANGED)) return

                //         val size = player.videoSize
                //         if (size.width <= 0 || size.height <= 0) return

                //         videoWidth = size.width
                //         videoHeight = size.height

                //         // 🔄 Auto rotate for portrait CCTV
                //         rotateAngle = if (videoHeight > videoWidth) 90f else 0f

                //         applyRotation()
                //     }
                // })

            // connect surface once available
            textureView.surfaceTextureListener = object : TextureView.SurfaceTextureListener {
                override fun onSurfaceTextureAvailable(st: android.graphics.SurfaceTexture, w: Int, h: Int) {
                    val surface = Surface(st)
                    player?.setVideoSurface(surface)
                    mediaUri?.let {
                        val mediaItem = MediaItem.fromUri(it)
                        player?.setMediaItem(mediaItem)
                        player?.repeatMode = if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
                        player?.prepare()
                        player?.playWhenReady = autoPlay
                    }
                    applyRotation()
                }
                override fun onSurfaceTextureSizeChanged(st: android.graphics.SurfaceTexture, w: Int, h: Int) {
                    applyRotation()
                }
                // override fun onSurfaceTextureDestroyed(st: android.graphics.SurfaceTexture): Boolean {
                //     player?.setVideoSurface(null)
                //     return true
                // }
                override fun onSurfaceTextureDestroyed(st: android.graphics.SurfaceTexture): Boolean {
                        return false // 🔥 KEEP SURFACE
                    }
                override fun onSurfaceTextureUpdated(st: android.graphics.SurfaceTexture) {}
            }
        } else {
            // player exists, update media
            mediaUri?.let {
                val mediaItem = MediaItem.fromUri(it)
                player?.setMediaItem(mediaItem)
                player?.prepare()
                player?.playWhenReady = autoPlay
            }
        }
    }

    fun release() {
        player?.release()
        player = null
    }
}

// 07
// package com.my_newapp.rotator

// import android.content.Context
// import android.graphics.Matrix
// import android.graphics.SurfaceTexture
// import android.view.Surface
// import android.view.SurfaceHolder
// import android.view.SurfaceView
// import android.view.TextureView
// import android.view.ViewGroup
// import android.widget.FrameLayout
// import com.google.android.exoplayer2.ExoPlayer
// import com.google.android.exoplayer2.MediaItem
// import com.google.android.exoplayer2.Player
// import com.google.android.exoplayer2.video.VideoSize
// import kotlin.math.abs

// class RotatablePlayerView(context: Context) : FrameLayout(context) {

//     // Views
//     private val surfaceView = SurfaceView(context)
//     private val textureView = TextureView(context)

//     // Player
//     private var player: ExoPlayer? = null

//     // State
//     private var mediaUri: String? = null
//     private var autoPlay = true
//     private var repeat = false
//     private var resizeMode = "contain" // contain | cover

//     private var rotateAngle = 0f
//     private var useTexture = false

//     var videoWidth = 0
//     var videoHeight = 0

//     init {
//         clipChildren = false
//         clipToPadding = false

//         // SurfaceView FIRST (performance)
//         addView(
//             surfaceView,
//             LayoutParams(
//                 ViewGroup.LayoutParams.MATCH_PARENT,
//                 ViewGroup.LayoutParams.MATCH_PARENT
//             )
//         )

//         // TextureView ABOVE (rotation)
//         addView(
//             textureView,
//             LayoutParams(
//                 ViewGroup.LayoutParams.MATCH_PARENT,
//                 ViewGroup.LayoutParams.MATCH_PARENT
//             )
//         )

//         textureView.visibility = GONE
//     }

//     /* ===================== PUBLIC API ===================== */

//     fun setSource(uri: String?) {
//         mediaUri = uri
//         preparePlayerIfNeeded()
//     }

//     fun setAutoPlay(flag: Boolean) {
//         autoPlay = flag
//         player?.playWhenReady = autoPlay
//     }

//     fun setRepeat(flag: Boolean) {
//         repeat = flag
//         player?.repeatMode =
//             if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
//     }

//     fun setResizeMode(mode: String?) {
//         resizeMode = mode ?: "contain"
//         applyRotation()
//     }

//     // React Native rotate prop
//     fun setRotate(angle: Float) {
//         rotateAngle = angle
//         updateRenderView()
//         applyRotation()
//     }

//     /* ===================== CORE LOGIC ===================== */

//     // Decide SurfaceView vs TextureView
//     private fun updateRenderView() {
//         val needTexture =
//             abs(rotateAngle) == 90f || abs(rotateAngle) == 270f

//         if (needTexture == useTexture) return
//         useTexture = needTexture

//         if (useTexture) {
//             surfaceView.visibility = GONE
//             textureView.visibility = VISIBLE
//             textureView.surfaceTexture?.let {
//                 player?.setVideoSurface(Surface(it))
//             }
//         } else {
//             textureView.visibility = GONE
//             surfaceView.visibility = VISIBLE
//             player?.setVideoSurfaceHolder(surfaceView.holder)
//         }
//     }

//     // Apply matrix ONLY on TextureView
//     private fun applyRotation() {
//         if (!useTexture) return

//         val vw = textureView.width.toFloat()
//         val vh = textureView.height.toFloat()
//         if (vw == 0f || vh == 0f) return

//         val cx = vw / 2f
//         val cy = vh / 2f

//         val matrix = Matrix()
//         matrix.postRotate(rotateAngle, cx, cy)

//         val swapped =
//             abs(rotateAngle) == 90f || abs(rotateAngle) == 270f

//         val scale =
//             if (swapped) {
//                 if (resizeMode == "cover")
//                     maxOf(vw / vh, vh / vw)
//                 else
//                     minOf(vw / vh, vh / vw)
//             } else {
//                 1f
//             }

//         matrix.postScale(scale, scale, cx, cy)
//         textureView.setTransform(matrix)
//         textureView.invalidate()
//     }

//     /* ===================== PLAYER SETUP ===================== */

//     private fun preparePlayerIfNeeded() {
//         if (player != null) return

//         player = ExoPlayer.Builder(context).build()

//         // Video size / rotation listener
//         player?.addListener(object : Player.Listener {
//             override fun onVideoSizeChanged(videoSize: VideoSize) {

//                 videoWidth = videoSize.width
//                 videoHeight = videoSize.height

//                 rotateAngle =
//                     if (videoSize.unappliedRotationDegrees != 0)
//                         videoSize.unappliedRotationDegrees.toFloat()
//                     else if (videoHeight > videoWidth)
//                         90f
//                     else
//                         0f

//                 updateRenderView()
//                 applyRotation()
//             }
//         })

//         // TextureView lifecycle
//         textureView.surfaceTextureListener =
//             object : TextureView.SurfaceTextureListener {

//                 override fun onSurfaceTextureAvailable(
//                     st: SurfaceTexture,
//                     w: Int,
//                     h: Int
//                 ) {
//                     if (useTexture) {
//                         player?.setVideoSurface(Surface(st))
//                     }
//                 }

//                 override fun onSurfaceTextureDestroyed(st: SurfaceTexture): Boolean {
//                     if (useTexture) player?.clearVideoSurface()
//                     return true
//                 }

//                 override fun onSurfaceTextureSizeChanged(
//                     st: SurfaceTexture,
//                     w: Int,
//                     h: Int
//                 ) {
//                     applyRotation()
//                 }

//                 override fun onSurfaceTextureUpdated(st: SurfaceTexture) {}
//             }

//         // SurfaceView lifecycle
//         surfaceView.holder.addCallback(object : SurfaceHolder.Callback {

//             override fun surfaceCreated(holder: SurfaceHolder) {
//                 if (!useTexture) {
//                     player?.setVideoSurfaceHolder(holder)
//                 }
//             }

//             override fun surfaceDestroyed(holder: SurfaceHolder) {
//                 if (!useTexture) player?.clearVideoSurface()
//             }

//             override fun surfaceChanged(
//                 holder: SurfaceHolder,
//                 format: Int,
//                 width: Int,
//                 height: Int
//             ) {}
//         })

//         // Load media
//         mediaUri?.let {
//             player?.setMediaItem(MediaItem.fromUri(it))
//             player?.repeatMode = if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
//             player?.prepare()
//             player?.playWhenReady = autoPlay
//         }
//     }

//     fun release() {
//         player?.release()
//         player = null
//     }
// }

// 07


// 08
//     package com.my_newapp.rotator

// import android.content.Context
// import android.graphics.Matrix
// import android.graphics.SurfaceTexture
// import android.view.Surface
// import android.view.SurfaceHolder
// import android.view.SurfaceView
// import android.view.TextureView
// import android.view.ViewGroup
// import android.widget.FrameLayout
// import com.google.android.exoplayer2.ExoPlayer
// import com.google.android.exoplayer2.MediaItem
// import com.google.android.exoplayer2.Player
// import com.google.android.exoplayer2.video.VideoSize

// class RotatablePlayerView(context: Context) : FrameLayout(context) {

//     private val textureView = TextureView(context)
//     private val surfaceView = SurfaceView(context)

//     private var player: ExoPlayer? = null
//     private var mediaUri: String? = null

//     private var rotateAngle = 0f
//     private var autoPlay = true
//     private var repeat = false
//     private var resizeMode = "contain"

//     private var useTexture = false

//     var videoWidth = 0
//     var videoHeight = 0

//     init {
//         clipChildren = false
//         clipToPadding = false

//         addView(
//             surfaceView,
//             LayoutParams(
//                 ViewGroup.LayoutParams.MATCH_PARENT,
//                 ViewGroup.LayoutParams.MATCH_PARENT
//             )
//         )

//         addView(
//             textureView,
//             LayoutParams(
//                 ViewGroup.LayoutParams.MATCH_PARENT,
//                 ViewGroup.LayoutParams.MATCH_PARENT
//             )
//         )

//         textureView.visibility = GONE
//     }

//     fun setSource(uri: String?) {
//         mediaUri = uri
//         preparePlayerIfNeeded()
//     }

//     fun setAutoPlay(flag: Boolean) {
//         autoPlay = flag
//         player?.playWhenReady = autoPlay
//     }

//     fun setRepeat(flag: Boolean) {
//         repeat = flag
//         player?.repeatMode =
//             if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
//     }

//     fun setResizeMode(mode: String?) {
//         resizeMode = mode ?: "contain"
//         applyRotation()
//     }

//     // 🔄 AUTO ROTATE
//     private fun updateRotation(videoW: Int, videoH: Int) {
//         rotateAngle =
//             if (videoH > videoW) 90f else 0f
//     }

//         // fun setRotate(angle: Float) {
//         //     rotateAngle = angle
//         //     updateRenderView()
//         //     applyRotation()
//         // }

//         fun setRotate(angle: Float) {
//                 rotateAngle =
//                     if (angle == 0f) rotateAngle   // auto
//                     else angle                      // manual

//                 updateRenderView()
//                 applyRotation()
//             }


//     // 🎯 SWITCH VIEW BASED ON ROTATION
//     private fun updateRenderView() {
//         useTexture = rotateAngle != 0f

//         if (useTexture) {
//             surfaceView.visibility = GONE
//             textureView.visibility = VISIBLE
//         } else {
//             textureView.visibility = GONE
//             surfaceView.visibility = VISIBLE
//         }
//     }

//     // 🔄 APPLY ROTATION (TextureView only)
//     private fun applyRotation() {
//         if (!useTexture) return

//         val vw = textureView.width.toFloat()
//         val vh = textureView.height.toFloat()
//         if (vw == 0f || vh == 0f) return

//         val cx = vw / 2f
//         val cy = vh / 2f

//         val matrix = Matrix()
//         matrix.postRotate(rotateAngle, cx, cy)

//         val swapped = rotateAngle == 90f || rotateAngle == 270f
//         if (swapped) {
//             val scale =
//                 if (resizeMode == "cover")
//                     maxOf(vw / vh, vh / vw)
//                 else
//                     minOf(vw / vh, vh / vw)

//             matrix.postScale(scale, scale, cx, cy)
//         }

//         textureView.setTransform(matrix)
//         textureView.invalidate()
//     }

//     private fun preparePlayerIfNeeded() {
//         if (player != null) return

//         player = ExoPlayer.Builder(context).build()

//         // 📐 VIDEO SIZE LISTENER
//         // player?.addListener(object : Player.Listener {
//         //     override fun onVideoSizeChanged(
//         //         width: Int,
//         //         height: Int,
//         //         unappliedRotationDegrees: Int,
//         //         pixelWidthHeightRatio: Float
//         //     ) {
//         //         videoWidth = width
//         //         videoHeight = height

//         //         rotateAngle =
//         //             if (unappliedRotationDegrees != 0)
//         //                 unappliedRotationDegrees.toFloat()
//         //             else if (height > width) 90f
//         //             else 0f

//         //         updateRenderView()
//         //         applyRotation()
//         //     }
//         // })
//         player?.addListener(object : Player.Listener {

//     override fun onVideoSizeChanged(videoSize: VideoSize) {

//         videoWidth = videoSize.width
//         videoHeight = videoSize.height

//         val rotationFromMeta = videoSize.unappliedRotationDegrees

//         rotateAngle =
//             if (rotationFromMeta != 0)
//                 rotationFromMeta.toFloat()
//             else if (videoHeight > videoWidth)
//                 90f
//             else
//                 0f

//         updateRenderView()
//         applyRotation()
//     }
// })


//         // 🎥 TEXTURE VIEW
//         textureView.surfaceTextureListener =
//             object : TextureView.SurfaceTextureListener {

//                 override fun onSurfaceTextureAvailable(
//                     st: SurfaceTexture,
//                     w: Int,
//                     h: Int
//                 ) {
//                     if (useTexture) {
//                         player?.setVideoSurface(Surface(st))
//                     }
//                 }

//                 override fun onSurfaceTextureDestroyed(st: SurfaceTexture): Boolean {
//                     if (useTexture) player?.clearVideoSurface()
//                     return true
//                 }

//                 override fun onSurfaceTextureSizeChanged(st: SurfaceTexture, w: Int, h: Int) {
//                     applyRotation()
//                 }

//                 override fun onSurfaceTextureUpdated(st: SurfaceTexture) {}
//             }

//         // 🎥 SURFACE VIEW (TV PERFORMANCE)
//         surfaceView.holder.addCallback(object : SurfaceHolder.Callback {

//             override fun surfaceCreated(holder: SurfaceHolder) {
//                 if (!useTexture) {
//                     player?.setVideoSurfaceHolder(holder)
//                 }
//             }

//             override fun surfaceDestroyed(holder: SurfaceHolder) {
//                 if (!useTexture) player?.clearVideoSurface()
//             }

//             override fun surfaceChanged(
//                 holder: SurfaceHolder,
//                 format: Int,
//                 width: Int,
//                 height: Int
//             ) {}
//         })

//         mediaUri?.let {
//             player?.setMediaItem(MediaItem.fromUri(it))
//             player?.repeatMode =
//                 if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
//             player?.prepare()
//             player?.playWhenReady = autoPlay
//         }
//     }

//     fun release() {
//         player?.release()
//         player = null
//     }
// }

// 08

// package com.my_newapp.rotator

// import android.content.Context
// import android.graphics.Matrix
// import android.view.Surface
// import android.view.TextureView
// import android.view.ViewGroup
// import android.widget.FrameLayout
// import androidx.media3.common.MediaItem
// import androidx.media3.common.Player
// import androidx.media3.exoplayer.ExoPlayer

// class RotatablePlayerView(context: Context) : FrameLayout(context) {

//     private val textureView = TextureView(context)
//     private var player: ExoPlayer? = null

//     private var mediaUri: String? = null
//     private var rotateAngle = 0f
//     private var autoPlay = true
//     private var repeat = false
//     private var resizeMode = "contain" // contain | cover

//     var videoWidth = 0
//     var videoHeight = 0

//     init {
//         clipChildren = false
//         clipToPadding = false

//         addView(
//             textureView,
//             LayoutParams(
//                 ViewGroup.LayoutParams.MATCH_PARENT,
//                 ViewGroup.LayoutParams.MATCH_PARENT
//             )
//         )
//     }

//     fun setSource(uri: String?) {
//         mediaUri = uri
//         preparePlayerIfNeeded()
//     }

//     fun setAutoPlay(flag: Boolean) {
//         autoPlay = flag
//         player?.playWhenReady = autoPlay
//     }

//     fun setRepeat(flag: Boolean) {
//         repeat = flag
//         player?.repeatMode =
//             if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
//     }

//     fun setRotate(angle: Float) {
//         rotateAngle = angle
//         applyRotation()
//     }

//     fun setResizeMode(mode: String?) {
//         resizeMode = mode ?: "contain"
//         applyRotation()
//     }

//     // 🔄 Rotation + scale fix
//     private fun applyRotation() {
//         val vw = textureView.width.toFloat()
//         val vh = textureView.height.toFloat()
//         if (vw == 0f || vh == 0f) return

//         val cx = vw / 2f
//         val cy = vh / 2f

//         val matrix = Matrix()
//         matrix.postRotate(rotateAngle, cx, cy)

//         val swapped = rotateAngle == 90f || rotateAngle == 270f
//         if (swapped) {
//             val scale =
//                 if (resizeMode == "cover")
//                     maxOf(vw / vh, vh / vw)
//                 else
//                     minOf(vw / vh, vh / vw)

//             matrix.postScale(scale, scale, cx, cy)
//         }

//         textureView.setTransform(matrix)
//         textureView.invalidate()
//     }

//     private fun preparePlayerIfNeeded() {
//         if (player != null) return

//         player = ExoPlayer.Builder(context).build()

//         // player?.addListener(object : Player.Listener {
//         //     override fun onVideoSizeChanged(videoSize: androidx.media3.common.VideoSize) {
//         //         videoWidth = videoSize.width
//         //         videoHeight = videoSize.height
//         //         applyRotation()
//         //     }
//         // })

//         player?.addListener(object : Player.Listener {

//     override fun onVideoSizeChanged(videoSize: androidx.media3.common.VideoSize) {

//         videoWidth = videoSize.width
//         videoHeight = videoSize.height

//         val metadataRotation = videoSize.unappliedRotationDegrees

//         rotateAngle = when {
//             metadataRotation != 0 -> metadataRotation.toFloat()
//             videoHeight > videoWidth -> 90f
//             else -> 0f
//         }

//         applyRotation()
//     }
// })


//         textureView.surfaceTextureListener =
//             object : TextureView.SurfaceTextureListener {

//                 override fun onSurfaceTextureAvailable(
//                     st: android.graphics.SurfaceTexture,
//                     width: Int,
//                     height: Int
//                 ) {
//                     player?.setVideoSurface(Surface(st))

//                     mediaUri?.let {
//                         player?.setMediaItem(MediaItem.fromUri(it))
//                         player?.repeatMode =
//                             if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
//                         player?.prepare()
//                         player?.playWhenReady = autoPlay
//                     }

//                     applyRotation()
//                 }

//                 override fun onSurfaceTextureSizeChanged(
//                     st: android.graphics.SurfaceTexture,
//                     width: Int,
//                     height: Int
//                 ) {
//                     applyRotation()
//                 }

//                 override fun onSurfaceTextureDestroyed(st: android.graphics.SurfaceTexture): Boolean {
//                     player?.clearVideoSurface()
//                     return true
//                 }

//                 override fun onSurfaceTextureUpdated(st: android.graphics.SurfaceTexture) {}
//             }
//     }

//     fun release() {
//         player?.release()
//         player = null
//     }
// }
