// package com.my_newapp.rotator

// import android.content.Context
// import android.graphics.Matrix
// import android.view.Surface
// import android.view.TextureView
// import android.view.ViewGroup
// import android.widget.FrameLayout
// import com.google.android.exoplayer2.ExoPlayer
// import com.google.android.exoplayer2.MediaItem
// import com.google.android.exoplayer2.ui.AspectRatioFrameLayout
// import com.google.android.exoplayer2.util.Util
// import com.google.android.exoplayer2.Player

// class RotatablePlayerViewold(context: Context) : FrameLayout(context) {

//     private val textureView: TextureView = TextureView(context)
//     private var player: ExoPlayer? = null
//     private var mediaUri: String? = null
//     private var rotateAngle: Float = 0f
//     private var repeat: Boolean = false
//     private var autoPlay: Boolean = true
//     private var resizeMode: String = "contain" // contain | cover
//     // private var resizeMode: Int = AspectRatioFrameLayout.RESIZE_MODE_FIT

//     var videoWidth = 0
//     var videoHeight = 0

//     init {
//         // wrapper config
//         clipChildren = false
//         clipToPadding = false

//         // add texture view as first child
//         val lp = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
//     //    add line 
//         lp.width = ViewGroup.LayoutParams.MATCH_PARENT
//         lp.height = ViewGroup.LayoutParams.MATCH_PARENT
//         addView(textureView, lp)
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
//         player?.repeatMode = if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
//     }

//     // fun setResizeMode(mode: Int) {
//     //     resizeMode = mode
//     //     // we keep it simple; ExoPlayer PlayerView isn't used, manual scaling can be done later
//     // }

//      fun setRotate(angle: Float) {
//         rotateAngle = angle
//         applyRotation()
//     }

//      fun setResizeMode(mode: String) {
//         resizeMode = mode ?: "contain"
//         applyRotation()
//     }

// //     private fun decideOrientation() {

// //     if (videoWidth == 0 || videoHeight == 0) return

// //     if (videoHeight > videoWidth) {
// //         // 📱 Portrait video
// //         rotateAngle = 90f
// //         resizeMode = "contain"
// //     } else {
// //         // 🖥️ Landscape video
// //         rotateAngle = 0f
// //         resizeMode = "cover"
// //     }

// //     textureView.post {
// //         applyRotation()
// //     }
// // }

//     // private fun applyRotation() {
//     //     // old code 
//     //     val px = textureView.width / 2f
//     //     val py = textureView.height / 2f
//     //     val matrix = Matrix()
//     //     matrix.postRotate(rotateAngle, px, py)
//     //     // old code 

//     //     // If rotated by 90 or 270, we might need to swap scaling — keep simple: setTransform
//     //     textureView.setTransform(matrix)
//     //     textureView.invalidate()
//     // }

//     // new code rote 
//         private fun applyRotation() {
//             val viewWidth = textureView.width.toFloat()
//             val viewHeight = textureView.height.toFloat()

//             if (viewWidth == 0f || viewHeight == 0f) return

//             val matrix = Matrix()

//             // Center pivot
//             // val px = viewWidth 
//             // val py = viewHeight 
//                 val px = viewWidth / 2f
//                 val py = viewHeight / 2f

//             // 🔄 Rotation
//             matrix.postRotate(rotateAngle, px, py)

//             // 📐 Scale fix for 90 / 270 degree
//             val isSwapped = rotateAngle == 90f || rotateAngle == 270f

//             val scaleX: Float
//             val scaleY: Float

//             if (isSwapped) {
//                 val scale = if (resizeMode == "cover") {
//                     maxOf(viewWidth / viewHeight, viewHeight / viewWidth)
//                 } else {
//                     minOf(viewWidth / viewHeight, viewHeight / viewWidth)
//                 }
//                 scaleX = scale
//                 scaleY = scale
//             } else {
//                 scaleX = 1f
//                 scaleY = 1f
//             }

//             matrix.postScale(scaleX, scaleY, px, py)

//             //  val scale: Float = if (isSwapped) {
//             //     if (resizeMode == "cover") {
//             //         maxOf(viewWidth / viewHeight, viewHeight / viewWidth)
//             //     } else {
//             //         minOf(viewWidth / viewHeight, viewHeight / viewWidth)
//             //     }
//             // } else {
//             //     1f
//             // }

//             // matrix.postScale(scale, scale, px, py)

//             textureView.setTransform(matrix)
//             textureView.invalidate()
//         }

// // private fun applyRotation() {
// //     val vw = textureView.width.toFloat()
// //     val vh = textureView.height.toFloat()

// //     // if (vw == 0f || vh == 0f || videoWidth == 0 || videoHeight == 0) return
// //     if (vw == 0f || vh == 0f) return

// //     val matrix = Matrix()
// //     val px = vw / 2f
// //     val py = vh / 2f

// //     val isSwapped = rotateAngle == 90f || rotateAngle == 270f

// //     val videoW = if (isSwapped) videoHeight.toFloat() else videoWidth.toFloat()
// //     val videoH = if (isSwapped) videoWidth.toFloat() else videoHeight.toFloat()

// //     val scaleX = vw / videoW
// //     val scaleY = vh / videoH

// //     val scale = if (resizeMode == "contain") {
// //         maxOf(scaleX, scaleY)
// //     } else { // contain
// //         minOf(scaleX, scaleY)
// //     }

// //     matrix.setRotate(rotateAngle, px, py)
// //     matrix.postScale(scale, scale, px, py)

// //     textureView?.setTransform(matrix)
// //     textureView?.invalidate()
// // }


//     // new code rote 

//     // newcode 23/12

// //     private fun applyRotation() {
// //     val viewW = textureView.width.toFloat()
// //     val viewH = textureView.height.toFloat()

// //     if (viewW == 0f || viewH == 0f || videoWidth == 0 || videoHeight == 0) return

// //     val matrix = Matrix()
// //     val px = viewW / 2f
// //     val py = viewH / 2f

// //     // 🔄 rotation
// //     matrix.postRotate(rotateAngle, px, py)

// //     val isRotated = rotateAngle == 90f || rotateAngle == 270f

// //     // 🎯 video size (swap when rotated)
// //     val videoW = if (isRotated) videoHeight.toFloat() else videoWidth.toFloat()
// //     val videoH = if (isRotated) videoWidth.toFloat() else videoHeight.toFloat()

// //     val scaleX = viewW / videoW
// //     val scaleY = viewH / videoH

// //     val scale = if (resizeMode == "cover") {
// //         maxOf(scaleX, scaleY)   // fullscreen
// //     } else {
// //         minOf(scaleX, scaleY)   // contain (no crop)
// //     }

// //     matrix.postScale(scale, scale, px, py)

// //     textureView.setTransform(matrix)
// //     textureView.invalidate()
// // }


// // private fun applyRotation() {
// //     val viewW = textureView.width.toFloat()
// //     val viewH = textureView.height.toFloat()

// //     if (viewW == 0f || viewH == 0f || videoWidth == 0 || videoHeight == 0) return

// //     val matrix = Matrix()

// //     val isRotated = rotateAngle == 90f || rotateAngle == 270f

// //     // 🎯 video size (swap if rotated)
// //     val videoW = if (isRotated) videoHeight.toFloat() else videoWidth.toFloat()
// //     val videoH = if (isRotated) videoWidth.toFloat() else videoHeight.toFloat()

// //     val scaleX = viewW / videoW
// //     val scaleY = viewH / videoH

// //     val scale = if (resizeMode == "cover") {
// //         maxOf(scaleX, scaleY)
// //     } else {
// //         minOf(scaleX, scaleY)
// //     }

// //     // 👉 1. Move center to origin
// //     matrix.postTranslate(-viewW / 2f, -viewH / 2f)

// //     // 👉 2. SCALE first
// //     matrix.postScale(scale, scale)

// //     // 👉 3. ROTATE after scale
// //     matrix.postRotate(rotateAngle)

// //     // 👉 4. Move back to center
// //     matrix.postTranslate(viewW / 2f, viewH / 2f)

// //     textureView.setTransform(matrix)
// //     textureView.invalidate()
// // }


//     // newcode 23/12 end

    
//     private fun preparePlayerIfNeeded() {
//         if (player == null) {
//             player = ExoPlayer.Builder(context).build()

//             //  //YAHI LISTENER ADD KARNA HAI
//                     // player?.addListener(object : Player.Listener {
//                     //     override fun onVideoSizeChanged(videoSize: com.google.android.exoplayer2.video.VideoSize) {
//                     //         videoWidth = videoSize.width
//                     //         videoHeight = videoSize.height
//                     //         applyRotation()

//                     //         // decideOrientation()
//                     //     }
//                     // })

//                     player?.addListener(object : Player.Listener {

//                     override fun onEvents(player: Player, events: Player.Events) {
//                         if (events.contains(Player.EVENT_VIDEO_SIZE_CHANGED)) {
//                             val size = player.videoSize
//                             videoWidth = size.width
//                             videoHeight = size.height
//                             applyRotation()
//                         }
//                     }
//                 })



//                     // player.addListener(object : Player.Listener {
//                     //     override fun onVideoSizeChanged(videoSize: VideoSize) {
//                     //         videoWidth = videoSize.width
//                     //         videoHeight = videoSize.height
//                     //         applyRotation()
//                     //     }
//                     // })

                   

            

//             // connect surface once available
//             textureView.surfaceTextureListener = object : TextureView.SurfaceTextureListener {
//                 override fun onSurfaceTextureAvailable(st: android.graphics.SurfaceTexture, w: Int, h: Int) {
//                     val surface = Surface(st)
//                     player?.setVideoSurface(surface)
//                     mediaUri?.let {
//                         val mediaItem = MediaItem.fromUri(it)
//                         player?.setMediaItem(mediaItem)
//                         player?.repeatMode = if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
//                         player?.prepare()
//                         player?.playWhenReady = autoPlay
//                     }
//                     applyRotation()
//                 }
//                 override fun onSurfaceTextureSizeChanged(st: android.graphics.SurfaceTexture, w: Int, h: Int) {
//                     applyRotation()
//                 }
//                 override fun onSurfaceTextureDestroyed(st: android.graphics.SurfaceTexture): Boolean {
//                     player?.setVideoSurface(null)
//                     return true
//                 }
//                 override fun onSurfaceTextureUpdated(st: android.graphics.SurfaceTexture) {}
//             }
//         } else {
//             // player exists, update media
//             mediaUri?.let {
//                 val mediaItem = MediaItem.fromUri(it)
//                 player?.setMediaItem(mediaItem)
//                 player?.prepare()
//                 player?.playWhenReady = autoPlay
//             }
//         }
//     }

//     fun release() {
//         player?.release()
//         player = null
//     }
// }


// // 22/12
// //     package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.graphics.SurfaceTexture
// // import android.view.Surface
// // import android.view.TextureView
// // import android.view.ViewGroup
// // import android.widget.FrameLayout
// // import com.google.android.exoplayer2.ExoPlayer
// // import com.google.android.exoplayer2.MediaItem
// // import com.google.android.exoplayer2.Player
// // import com.google.android.exoplayer2.video.VideoSize

// // class RotatablePlayerView(context: Context) : FrameLayout(context) {

// //     private val textureView: TextureView = TextureView(context)
// //     private var player: ExoPlayer? = null
// //     private var mediaUri: String? = null

// //     private var rotateAngle = 0f          // 0 / 90 / 270
// //     private var autoPlay = true
// //     private var repeat = false

// //     // 🔴 Video actual size
// //     private var videoWidth = 0
// //     private var videoHeight = 0

// //     // Resize mode auto → portrait = contain, landscape = cover
// //     private var resizeMode = "cover"

// //     init {
// //         clipChildren = false
// //         clipToPadding = false

// //         val lp = LayoutParams(
// //             ViewGroup.LayoutParams.MATCH_PARENT,
// //             ViewGroup.LayoutParams.MATCH_PARENT
// //         )
// //         addView(textureView, lp)
// //     }

// //     // ================= PUBLIC API =================
// //     fun setSource(uri: String?) {
// //         mediaUri = uri
// //         preparePlayerIfNeeded()
// //     }

// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyRotation()
// //     }

// //     fun setAutoPlay(flag: Boolean) {
// //         autoPlay = flag
// //         player?.playWhenReady = autoPlay
// //     }

// //     fun setRepeat(flag: Boolean) {
// //         repeat = flag
// //         player?.repeatMode =
// //             if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
// //     }

// //     // ================= PLAYER SETUP =================
// //     private fun preparePlayerIfNeeded() {
// //         if (player != null) return

// //         player = ExoPlayer.Builder(context).build()

// //         // 🔹 Listen for actual video size
// //         player?.addListener(object : Player.Listener {
// //             override fun onVideoSizeChanged(videoSize: VideoSize) {
// //                 videoWidth = videoSize.width
// //                 videoHeight = videoSize.height
// //                 applyRotation()
// //             }

// //             override fun onPlaybackStateChanged(state: Int) {
// //                 if (state == Player.STATE_READY) {
// //                     applyRotation()
// //                 }
// //             }
// //         })

// //         textureView.surfaceTextureListener = object : TextureView.SurfaceTextureListener {
// //             override fun onSurfaceTextureAvailable(
// //                 surfaceTexture: SurfaceTexture,
// //                 width: Int,
// //                 height: Int
// //             ) {
// //                 val surface = Surface(surfaceTexture)
// //                 player?.setVideoSurface(surface)

// //                 mediaUri?.let {
// //                     player?.setMediaItem(MediaItem.fromUri(it))
// //                     player?.repeatMode =
// //                         if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
// //                     player?.prepare()
// //                     player?.playWhenReady = autoPlay
// //                 }
// //             }

// //             override fun onSurfaceTextureSizeChanged(
// //                 surfaceTexture: SurfaceTexture,
// //                 width: Int,
// //                 height: Int
// //             ) {
// //                 applyRotation()
// //             }

// //             override fun onSurfaceTextureDestroyed(surfaceTexture: SurfaceTexture): Boolean {
// //                 player?.setVideoSurface(null)
// //                 return true
// //             }

// //             override fun onSurfaceTextureUpdated(surfaceTexture: SurfaceTexture) {}
// //         }
// //     }

// //     // ================= AUTO RESIZE MODE =================
// //     private fun autoUpdateResizeMode() {
// //         val viewWidth = width
// //         val viewHeight = height

// //         if (viewWidth == 0 || viewHeight == 0) return

// //         resizeMode = if (viewHeight > viewWidth) {
// //             // Portrait screen → fit video inside
// //             "contain"
// //         } else {
// //             // Landscape screen → full screen
// //             "cover"
// //         }
// //     }

// //     // ================= CORE ROTATION & SCALE =================
// //     private fun applyRotation() {
// //         autoUpdateResizeMode() // portrait/landscape auto switch

// //         val viewWidth = textureView.width.toFloat()
// //         val viewHeight = textureView.height.toFloat()

// //         if (viewWidth == 0f || viewHeight == 0f ||
// //             videoWidth == 0 || videoHeight == 0
// //         ) return

// //         val matrix = Matrix()
// //         val px = viewWidth / 2f
// //         val py = viewHeight / 2f

// //         // 🔄 Rotate
// //         matrix.postRotate(rotateAngle, px, py)

// //         val isSwapped = rotateAngle == 90f || rotateAngle == 270f

// //         val videoAspect =
// //             if (isSwapped) videoHeight.toFloat() / videoWidth
// //             else videoWidth.toFloat() / videoHeight

// //         val viewAspect = viewWidth / viewHeight

// //         val scale: Float = if (resizeMode == "cover") {
// //             // Full screen, crop allowed
// //             if (videoAspect > viewAspect)
// //                 viewHeight / videoHeight.toFloat()
// //             else
// //                 viewWidth / videoWidth.toFloat()
// //         } else {
// //             // Contain → fit fully, black bars if needed
// //             if (videoAspect > viewAspect)
// //                 viewWidth / videoWidth.toFloat()
// //             else
// //                 viewHeight / videoHeight.toFloat()
// //         }

// //         matrix.postScale(scale, scale, px, py)
// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     // ================= CLEANUP =================
// //     fun release() {
// //         player?.release()
// //         player = null
// //     }
// // }

// // 22/12

// // new code 19/12
// // new code 19/12

// // hidth 
// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.view.Surface
// // import android.view.TextureView
// // import android.widget.FrameLayout
// // import com.google.android.exoplayer2.ExoPlayer
// // import com.google.android.exoplayer2.MediaItem

// // class RotatablePlayerView(context: Context) : FrameLayout(context) {

// //     private val textureView: TextureView = TextureView(context)
// //     private var player: ExoPlayer? = null

// //     private var mediaUri: String? = null
// //     private var rotateAngle: Float = 0f
// //     private var repeat: Boolean = false
// //     private var autoPlay: Boolean = true

// //     init {
// //         clipChildren = false
// //         clipToPadding = false
// //         val lp = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
// //         addView(textureView, lp)
// //     }

// //     fun setSource(uri: String?) {
// //         mediaUri = uri
// //         preparePlayer()
// //     }

// //     fun setAutoPlay(flag: Boolean) {
// //         autoPlay = flag
// //         player?.playWhenReady = flag
// //     }

// //     fun setRepeat(flag: Boolean) {
// //         repeat = flag
// //         player?.repeatMode = if (flag) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
// //     }

// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyRotation()
// //     }

// //     // ----------------------------------------------------------------------
// //     // 🔥 FULL WORKING ROTATION + SCALE (Android TV perfect)
// //     // ----------------------------------------------------------------------
// //     private fun applyRotation() {
// //         val w = textureView.width.toFloat()
// //         val h = textureView.height.toFloat()

// //         if (w == 0f || h == 0f) return

// //         val matrix = Matrix()
// //         val cx = w / 2f
// //         val cy = h / 2f

// //         matrix.postRotate(rotateAngle, cx, cy)

// //         val isSwap = rotateAngle % 100 != 0f
// //         if (isSwap) {
// //             val scaleX = h / w
// //             val scaleY = w / h
// //             matrix.postScale(scaleX, scaleY, cx, cy)
// //         }

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }
// //     // ----------------------------------------------------------------------

// //     private fun preparePlayer() {
// //         if (player == null) {
// //             player = ExoPlayer.Builder(context).build()

// //             textureView.surfaceTextureListener =
// //                 object : TextureView.SurfaceTextureListener {
// //                     override fun onSurfaceTextureAvailable(st: android.graphics.SurfaceTexture, w: Int, h: Int) {
// //                         val surface = Surface(st)
// //                         player?.setVideoSurface(surface)

// //                         mediaUri?.let {
// //                             val mediaItem = MediaItem.fromUri(it)
// //                             player?.setMediaItem(mediaItem)
// //                             player?.repeatMode =
// //                                 if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
// //                             player?.prepare()
// //                             player?.playWhenReady = autoPlay
// //                         }

// //                         applyRotation()
// //                     }

// //                     override fun onSurfaceTextureSizeChanged(
// //                         st: android.graphics.SurfaceTexture,
// //                         w: Int,
// //                         h: Int
// //                     ) {
// //                         applyRotation()
// //                     }

// //                     override fun onSurfaceTextureDestroyed(st: android.graphics.SurfaceTexture): Boolean {
// //                         player?.setVideoSurface(null)
// //                         return true
// //                     }

// //                     override fun onSurfaceTextureUpdated(st: android.graphics.SurfaceTexture) {}
// //                 }
// //         } else {
// //             mediaUri?.let {
// //                 val mediaItem = MediaItem.fromUri(it)
// //                 player?.setMediaItem(mediaItem)
// //                 player?.prepare()
// //                 player?.playWhenReady = autoPlay
// //             }
// //         }
// //     }

// //     fun release() {
// //         player?.release()
// //         player = null
// //     }
// // }

// // hidth 

// // new code 131
// //     package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.view.Surface
// // import android.view.TextureView
// // import android.widget.FrameLayout
// // import com.google.android.exoplayer2.ExoPlayer
// // import com.google.android.exoplayer2.MediaItem

// // class RotatablePlayerView(context: Context) : FrameLayout(context) {

// //     private val textureView = TextureView(context)
// //     private var player: ExoPlayer? = null
// //     private var mediaUri: String? = null
// //     private var angle: Float = 0f

// //     init {
// //         addView(
// //             textureView,
// //             LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
// //         )
// //     }

// //     fun setSource(url: String?) {
// //         mediaUri = url
// //         preparePlayer()
// //     }

// //     fun setRotate(rot: Float) {
// //         angle = rot
// //         applyRotation()
// //     }

// //     fun setAutoPlay(flag: Boolean) {
// //         player?.playWhenReady = flag
// //     }

// //     fun setRepeat(flag: Boolean) {
// //         player?.repeatMode =
// //             if (flag) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
// //     }

// //     private fun applyRotation() {
// //         val w = textureView.width.toFloat()
// //         val h = textureView.height.toFloat()
// //         if (w == 0f || h == 0f) return

// //         val matrix = Matrix()
// //         matrix.postRotate(angle, w / 2, h / 2)

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     private fun preparePlayer() {
// //         if (player == null) {
// //             player = ExoPlayer.Builder(context).build()

// //             textureView.surfaceTextureListener =
// //                 object : TextureView.SurfaceTextureListener {
// //                     override fun onSurfaceTextureAvailable(tex: android.graphics.SurfaceTexture, w: Int, h: Int) {
// //                         player?.setVideoSurface(Surface(tex))

// //                         mediaUri?.let {
// //                             val item = MediaItem.fromUri(it)
// //                             player!!.setMediaItem(item)
// //                             player!!.prepare()
// //                             player!!.play()
// //                         }
// //                         applyRotation()
// //                     }

// //                     override fun onSurfaceTextureSizeChanged(tex: android.graphics.SurfaceTexture, w: Int, h: Int) {
// //                         applyRotation()
// //                     }

// //                     override fun onSurfaceTextureDestroyed(tex: android.graphics.SurfaceTexture): Boolean {
// //                         player?.setVideoSurface(null)
// //                         return true
// //                     }

// //                     override fun onSurfaceTextureUpdated(tex: android.graphics.SurfaceTexture) {}
// //                 }

// //         } else {
// //             mediaUri?.let {
// //                 val item = MediaItem.fromUri(it)
// //                 player!!.setMediaItem(item)
// //                 player!!.prepare()
// //                 player!!.play()
// //             }
// //         }
// //     }

// //     fun release() {
// //         player?.release()
// //         player = null
// //     }
// // }

// // new code 131

// // new code 6:00
// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.graphics.SurfaceTexture
// // import android.view.Surface
// // import android.view.TextureView
// // import android.widget.FrameLayout
// // import com.google.android.exoplayer2.ExoPlayer
// // import com.google.android.exoplayer2.MediaItem
// // import kotlin.math.max
// // import kotlin.math.min

// // class RotatablePlayerView(context: Context) : FrameLayout(context) {

// //     private val textureView: TextureView = TextureView(context)
// //     private var player: ExoPlayer? = null
// //     private var mediaUri: String? = null

// //     private var rotateAngle: Float = 0f
// //     private var repeat: Boolean = false
// //     private var autoPlay: Boolean = true

// //     // RN resizeMode mapping
// //     private var resizeMode: String = "contain"

// //     private var videoWidth = 0
// //     private var videoHeight = 0

// //     init {
// //         clipChildren = false
// //         clipToPadding = false

// //         val lp = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
// //         addView(textureView, lp)
// //     }

// //     fun setSource(uri: String?) {
// //         mediaUri = uri
// //         preparePlayerIfNeeded()
// //     }

// //     fun setAutoPlay(flag: Boolean) {
// //         autoPlay = flag
// //         player?.playWhenReady = autoPlay
// //     }

// //     fun setRepeat(flag: Boolean) {
// //         repeat = flag
// //         player?.repeatMode = if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
// //     }

// //     fun setResizeMode(mode: String?) {
// //         resizeMode = mode ?: "contain"
// //         applyResizeMode()
// //     }

// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyRotation()
// //     }

// //     private fun preparePlayerIfNeeded() {
// //         if (player == null) {
// //             player = ExoPlayer.Builder(context).build()

// //             textureView.surfaceTextureListener =
// //                 object : TextureView.SurfaceTextureListener {
// //                     override fun onSurfaceTextureAvailable(st: SurfaceTexture, w: Int, h: Int) {
// //                         val surface = Surface(st)
// //                         player?.setVideoSurface(surface)

// //                         mediaUri?.let {
// //                             val mediaItem = MediaItem.fromUri(it)
// //                             player?.setMediaItem(mediaItem)

// //                             player?.prepare()
// //                             player?.playWhenReady = autoPlay
// //                         }

// //                         applyRotation()
// //                         applyResizeMode()
// //                     }

// //                     override fun onSurfaceTextureSizeChanged(st: SurfaceTexture, w: Int, h: Int) {
// //                         applyResizeMode()
// //                         applyRotation()
// //                     }

// //                     override fun onSurfaceTextureUpdated(st: SurfaceTexture) {}

// //                     override fun onSurfaceTextureDestroyed(st: SurfaceTexture): Boolean {
// //                         player?.setVideoSurface(null)
// //                         return true
// //                     }
// //                 }

// //             // video size listener
// //             player?.addListener(object : com.google.android.exoplayer2.Player.Listener {
// //                 override fun onVideoSizeChanged(videoSize: com.google.android.exoplayer2.video.VideoSize) {
// //                     videoWidth = videoSize.width
// //                     videoHeight = videoSize.height
// //                     applyResizeMode()
// //                 }
// //             })

// //         } else {
// //             val mediaItem = MediaItem.fromUri(mediaUri!!)
// //             player?.setMediaItem(mediaItem)
// //             player?.prepare()
// //             player?.playWhenReady = autoPlay
// //         }
// //     }

// //     // ----------------------------
// //     // RESIZEMODE LOGIC
// //     // ----------------------------
// //     private fun applyResizeMode() {
// //         if (videoWidth == 0 || videoHeight == 0) return

// //         val viewW = width.toFloat()
// //         val viewH = height.toFloat()
// //         val videoW = videoWidth.toFloat()
// //         val videoH = videoHeight.toFloat()

// //         val matrix = Matrix()

// //         val scaleX = viewW / videoW
// //         val scaleY = viewH / videoH

// //         when (resizeMode) {

// //             "cover" -> {
// //                 val scale = max(scaleX, scaleY)
// //                 matrix.setScale(scale, scale, viewW / 2, viewH / 2)
// //             }

// //             "contain" -> {
// //                 val scale = min(scaleX, scaleY)
// //                 matrix.setScale(scale, scale, viewW / 2, viewH / 2)
// //             }

// //             "stretch" -> {
// //                 matrix.setScale(scaleX, scaleY, viewW / 2, viewH / 2)
// //             }

// //             "center" -> {
// //                 val offsetX = (viewW - videoW) / 2
// //                 val offsetY = (viewH - videoH) / 2
// //                 matrix.postTranslate(offsetX, offsetY)
// //             }

// //             else -> {
// //                 val scale = min(scaleX, scaleY)
// //                 matrix.setScale(scale, scale, viewW / 2, viewH / 2)
// //             }
// //         }

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     // ----------------------------
// //     // ROTATION LOGIC
// //     // ----------------------------
// //     private fun applyRotation() {
// //         val px = width / 2f
// //         val py = height / 2f

// //         val matrix = Matrix()
// //         matrix.postRotate(rotateAngle, px, py)

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     fun release() {
// //         player?.release()
// //         player = null
// //     }
// // }

// // new code 6:00




// // new code 

// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.util.AttributeSet
// // import android.view.TextureView
// // import android.widget.FrameLayout

// // class RotatablePlayerView @JvmOverloads constructor(
// //     context: Context,
// //     attrs: AttributeSet? = null
// // ) : FrameLayout(context, attrs) {

// //     private val textureView: TextureView = TextureView(context)
// //     private var rotateAngle: Float = 0f

// //     init {
// //         clipChildren = false
// //         clipToPadding = false

// //         val lp = LayoutParams(
// //             LayoutParams.MATCH_PARENT,
// //             LayoutParams.MATCH_PARENT
// //         )
// //         addView(textureView, lp)
// //     }

// //     /** 👉 JS से angle मिलेगा (0, 90, 180, 270) */
// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyRotation()
// //     }

// //     /** 👉 Pure rotation logic */
// //     private fun applyRotation() {
// //         if (textureView.width == 0 || textureView.height == 0) return

// //         val px = textureView.width / 2f
// //         val py = textureView.height / 2f

// //         val matrix = Matrix()
// //         matrix.postRotate(rotateAngle, px, py)

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     /** 👉 React Native useTextureView={true} के वीडियो को इस TextureView से attach करेंगे */
// //     fun getTextureView(): TextureView = textureView
// // }



// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.media.MediaPlayer
// // import android.view.Surface
// // import android.view.TextureView
// // import android.widget.FrameLayout
// // import android.util.AttributeSet

// // class RotatablePlayerView @JvmOverloads constructor(
// //     context: Context,
// //     attrs: AttributeSet? = null
// // ) : FrameLayout(context, attrs) {

// //     private val textureView: TextureView = TextureView(context)
// //     private var rotateAngle: Float = 0f
// //     private var mediaPlayer: MediaPlayer? = null

// //     init {
// //         clipChildren = false
// //         clipToPadding = false
// //         addView(textureView, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
// //     }

// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyRotation()
// //     }

// //     private fun applyRotation() {
// //         if (textureView.width == 0 || textureView.height == 0) return
// //         val px = textureView.width / 2f
// //         val py = textureView.height / 2f
// //         val matrix = Matrix()
// //         matrix.postRotate(rotateAngle, px, py)
// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     // fun setVideoUrl(url: String) {
// //     //     if (mediaPlayer == null) mediaPlayer = MediaPlayer()
// //     //     mediaPlayer?.reset()
// //     //     mediaPlayer?.setDataSource(url)
// //     //     mediaPlayer?.setSurface(Surface(textureView.surfaceTexture))
// //     //     mediaPlayer?.isLooping = true
// //     //     mediaPlayer?.prepareAsync()
// //     //     mediaPlayer?.setOnPreparedListener { mp -> mp.start() }
// //     // }

// //     fun releasePlayer() {
// //         mediaPlayer?.release()
// //         mediaPlayer = null
// //     }

// //     fun getTextureView(): TextureView = textureView
// // }


// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.widget.FrameLayout

// // class RotatablePlayerView(context: Context) : FrameLayout(context) 
// // {

// //     fun setRotationAngle(angle: Float) {
// //         this.rotation = angle
// //     }
// // }


// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.graphics.SurfaceTexture
// // import android.util.AttributeSet
// // import android.view.TextureView
// // import android.widget.FrameLayout

// // class RotatablePlayerView @JvmOverloads constructor(
// //     context: Context,
// //     attrs: AttributeSet? = null
// // ) : FrameLayout(context, attrs) {

// //     private val textureView: TextureView = TextureView(context)
// //     private var rotateAngle: Float = 0f

// //     init {
// //         clipChildren = false
// //         clipToPadding = false

// //         addView(textureView, LayoutParams(
// //             LayoutParams.MATCH_PARENT,
// //             LayoutParams.MATCH_PARENT
// //         ))

// //         textureView.surfaceTextureListener = object : TextureView.SurfaceTextureListener {
// //             override fun onSurfaceTextureAvailable(st: SurfaceTexture, w: Int, h: Int) {
// //                 applyRotation()
// //             }

// //             override fun onSurfaceTextureSizeChanged(st: SurfaceTexture, w: Int, h: Int) {
// //                 applyRotation()
// //             }

// //             override fun onSurfaceTextureDestroyed(st: SurfaceTexture): Boolean = false
// //             override fun onSurfaceTextureUpdated(st: SurfaceTexture) {}
// //         }
// //     }

// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyRotation()
// //     }

// //     private fun applyRotation() {
// //         if (textureView.width == 0 || textureView.height == 0) return

// //         val px = textureView.width / 2f
// //         val py = textureView.height / 2f

// //         val matrix = Matrix()
// //         matrix.postRotate(rotateAngle, px, py)

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     fun getTextureView(): TextureView = textureView
// // }




// // secound code 
// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.graphics.SurfaceTexture
// // import android.view.Surface
// // import android.view.TextureView
// // import android.widget.FrameLayout
// // import com.google.android.exoplayer2.ExoPlayer
// // import com.google.android.exoplayer2.MediaItem
// // import com.google.android.exoplayer2.Player
// // import com.google.android.exoplayer2.video.VideoSize
// // import com.google.android.exoplayer2.ui.AspectRatioFrameLayout

// // class RotatablePlayerView(context: Context) : FrameLayout(context) {

// //     private val textureView: TextureView = TextureView(context)
// //     private var player: ExoPlayer? = null
// //     private var mediaUri: String? = null
// //     private var rotateAngle: Float = 0f
// //     private var repeat: Boolean = false
// //     private var autoPlay: Boolean = true
// //     private var resizeMode: Int = AspectRatioFrameLayout.RESIZE_MODE_FIT

// //     private var videoW = 0
// //     private var videoH = 0

// //     init {
// //         clipChildren = false
// //         clipToPadding = false

// //         val lp = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
// //         addView(textureView, lp)
// //     }

// //     fun setSource(uri: String?) {
// //         mediaUri = uri
// //         preparePlayerIfNeeded()
// //     }

// //     fun setAutoPlay(flag: Boolean) {
// //         autoPlay = flag
// //         player?.playWhenReady = autoPlay
// //     }

// //     fun setRepeat(flag: Boolean) {
// //         repeat = flag
// //         player?.repeatMode = if (repeat) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
// //     }

// //     fun setResizeMode(mode: Int) {
// //         resizeMode = mode
// //         applyResize()
// //     }

// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyRotation()
// //     }

// //     private fun applyRotation() {
// //         val px = textureView.width / 2f
// //         val py = textureView.height / 2f

// //         val matrix = Matrix()
// //         matrix.postRotate(rotateAngle, px, py)

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     private fun applyResize() {
// //         if (videoW == 0 || videoH == 0) return
// //         if (width == 0 || height == 0) return

// //         val parentW = width.toFloat()
// //         val parentH = height.toFloat()

// //         val scaleX = parentW / videoW
// //         val scaleY = parentH / videoH

// //         val finalScale = when (resizeMode) {

// //             AspectRatioFrameLayout.RESIZE_MODE_FILL -> maxOf(scaleX, scaleY)

// //             AspectRatioFrameLayout.RESIZE_MODE_ZOOM -> maxOf(scaleX, scaleY)

// //             AspectRatioFrameLayout.RESIZE_MODE_FIT -> minOf(scaleX, scaleY) // contain

// //             else -> minOf(scaleX, scaleY)
// //         }

// //         textureView.scaleX = finalScale
// //         textureView.scaleY = finalScale
// //     }

// //     private fun preparePlayerIfNeeded() {
// //         if (player != null) {
// //             mediaUri?.let {
// //                 val mediaItem = MediaItem.fromUri(it)
// //                 player!!.setMediaItem(mediaItem)
// //                 player!!.prepare()
// //                 player!!.playWhenReady = autoPlay
// //             }
// //             return
// //         }

// //         player = ExoPlayer.Builder(context).build()

// //         player!!.addListener(object : Player.Listener {
// //             override fun onVideoSizeChanged(size: VideoSize) {
// //                 videoW = size.width
// //                 videoH = size.height
// //                 applyResize()
// //             }
// //         })

// //         textureView.surfaceTextureListener = object : TextureView.SurfaceTextureListener {
// //             override fun onSurfaceTextureAvailable(st: SurfaceTexture, w: Int, h: Int) {
// //                 player!!.setVideoSurface(Surface(st))
// //                 mediaUri?.let {
// //                     val mediaItem = MediaItem.fromUri(it)
// //                     player!!.setMediaItem(mediaItem)
// //                     player!!.prepare()
// //                     player!!.playWhenReady = autoPlay
// //                 }
// //                 applyRotation()
// //             }

// //             override fun onSurfaceTextureSizeChanged(st: SurfaceTexture, w: Int, h: Int) {
// //                 applyRotation()
// //             }

// //             override fun onSurfaceTextureDestroyed(st: SurfaceTexture): Boolean {
// //                 player!!.setVideoSurface(null)
// //                 return true
// //             }

// //             override fun onSurfaceTextureUpdated(st: SurfaceTexture) {}
// //         }
// //     }

// //     fun release() {
// //         player?.release()
// //         player = null
// //     }
// // }


// // new code 


// // package com.my_newapp.rotator

// // import android.content.Context
// // import android.graphics.Matrix
// // import android.graphics.SurfaceTexture
// // import android.view.Surface
// // import android.view.TextureView
// // import android.widget.FrameLayout
// // import com.google.android.exoplayer2.ExoPlayer
// // import com.google.android.exoplayer2.MediaItem
// // import com.google.android.exoplayer2.video.VideoSize

// // class RotatablePlayerView(context: Context) : FrameLayout(context) {

// //     private val textureView = TextureView(context)
// //     private var player: ExoPlayer? = null
// //     private var mediaUri: String? = null
// //     private var rotateAngle: Float = 0f
// //     private var repeat: Boolean = false
// //     private var autoPlay: Boolean = true

// //     // 0 = contain, 1 = cover, 2 = stretch
// //     private var resizeMode: Int = 0

// //     init {
// //         clipChildren = false
// //         clipToPadding = false

// //         val lp = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
// //         addView(textureView, lp)
// //     }

// //     fun setSource(uri: String?) {
// //         mediaUri = uri
// //         preparePlayerIfNeeded()
// //     }

// //     fun setAutoPlay(flag: Boolean) {
// //         autoPlay = flag
// //         player?.playWhenReady = autoPlay
// //     }

// //     fun setRepeat(flag: Boolean) {
// //         repeat = flag
// //         player?.repeatMode = if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
// //     }

// //     fun setResizeMode(mode: Int) {
// //         resizeMode = mode
// //         applyScaling()
// //     }

// //     fun setRotate(angle: Float) {
// //         rotateAngle = angle
// //         applyScaling()
// //     }

// //     private fun preparePlayerIfNeeded() {
// //         if (player == null) {
// //             player = ExoPlayer.Builder(context).build()
// //             textureView.surfaceTextureListener = object : TextureView.SurfaceTextureListener {
// //                 override fun onSurfaceTextureAvailable(st: SurfaceTexture, w: Int, h: Int) {
// //                     player?.setVideoSurface(Surface(st))
// //                     playSource()
// //                 }
// //                 override fun onSurfaceTextureSizeChanged(st: SurfaceTexture, w: Int, h: Int) {
// //                     applyScaling()
// //                 }
// //                 override fun onSurfaceTextureDestroyed(st: SurfaceTexture): Boolean {
// //                     player?.setVideoSurface(null)
// //                     return true
// //                 }
// //                 override fun onSurfaceTextureUpdated(st: SurfaceTexture) {}
// //             }

// //             // Video size listener
// //             player?.addListener(object : com.google.android.exoplayer2.Player.Listener {
// //                 override fun onVideoSizeChanged(videoSize: VideoSize) {
// //                     applyScaling()
// //                 }
// //             })
// //         } else {
// //             playSource()
// //         }
// //     }

// //     private fun playSource() {
// //         mediaUri?.let {
// //             val mediaItem = MediaItem.fromUri(it)
// //             player?.setMediaItem(mediaItem)
// //             player?.repeatMode = if (repeat) ExoPlayer.REPEAT_MODE_ONE else ExoPlayer.REPEAT_MODE_OFF
// //             player?.prepare()
// //             player?.playWhenReady = autoPlay
// //         }
// //     }

// //     // ⭐⭐ MAIN SCALING + ROTATION LOGIC ⭐⭐
// //     private fun applyScaling() {
// //         val vw = textureView.width.toFloat()
// //         val vh = textureView.height.toFloat()
// //         if (vw == 0f || vh == 0f) return

// //         val size = player?.videoSize ?: return
// //         val videoW = size.width.toFloat()
// //         val videoH = size.height.toFloat()
// //         if (videoW == 0f || videoH == 0f) return

// //         val matrix = Matrix()

// //         // Rotation first
// //         matrix.postRotate(rotateAngle, vw / 2, vh / 2)

// //         val scaleX = vw / videoW
// //         val scaleY = vh / videoH

// //         when (resizeMode) {
// //             0 -> { // contain
// //                 val scale = kotlin.math.min(scaleX, scaleY)
// //                 matrix.postScale(scale, scale, vw / 2, vh / 2)
// //             }
// //             1 -> { // cover
// //                 val scale = kotlin.math.max(scaleX, scaleY)
// //                 matrix.postScale(scale, scale, vw / 2, vh / 2)
// //             }
// //             2 -> { // stretch
// //                 matrix.postScale(scaleX, scaleY, vw / 2, vh / 2)
// //             }
// //         }

// //         textureView.setTransform(matrix)
// //         textureView.invalidate()
// //     }

// //     fun release() {
// //         player?.release()
// //         player = null
// //     }
// // }
