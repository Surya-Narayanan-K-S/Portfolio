package com.surya.portfolio.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val VoidBlack = Color(0xFF030206)
val NebulaSurface = Color(0xFF0E0B18)
val EmberAccent = Color(0xFFFF8A2A)
val VioletAccent = Color(0xFFB45CFF)
val EmeraldAccent = Color(0xFF25D36C)
val StarlightText = Color(0xFFF4F1FA)
val MutedText = Color(0xFFA9A2BA)

private val CosmicColors = darkColorScheme(
    primary = EmberAccent,
    secondary = VioletAccent,
    tertiary = EmeraldAccent,
    background = VoidBlack,
    surface = NebulaSurface,
    onPrimary = VoidBlack,
    onBackground = StarlightText,
    onSurface = StarlightText,
    onSurfaceVariant = MutedText,
)

@Composable
fun SuryaPortfolioTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = CosmicColors,
        content = content,
    )
}
