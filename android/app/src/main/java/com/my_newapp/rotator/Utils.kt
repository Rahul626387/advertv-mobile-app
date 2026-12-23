package com.my_newapp.rotator

object Utils {
    // normalize angle to 0..359
    fun normalizeAngle(angle: Float): Float {
        var a = angle % 360f
        if (a < 0) a += 360f
        return a
    }

    fun isSwapNeeded(angle: Float): Boolean {
        val a = normalizeAngle(angle)
        return (a == 90f || a == 270f)
    }
}
