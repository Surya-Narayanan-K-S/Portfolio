package com.surya.portfolio

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.Email
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import com.surya.portfolio.ui.screens.AboutScreen
import com.surya.portfolio.ui.screens.ContactScreen
import com.surya.portfolio.ui.screens.ProjectsScreen
import com.surya.portfolio.ui.screens.SkillsScreen
import com.surya.portfolio.ui.theme.SuryaPortfolioTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            SuryaPortfolioTheme {
                var tab by rememberSaveable { mutableIntStateOf(0) }
                val tabs = listOf(
                    "About" to Icons.Default.Person,
                    "Skills" to Icons.Default.Build,
                    "Projects" to Icons.Default.Star,
                    "Contact" to Icons.Default.Email,
                )

                Scaffold(
                    bottomBar = {
                        NavigationBar {
                            tabs.forEachIndexed { index, (label, icon) ->
                                NavigationBarItem(
                                    selected = tab == index,
                                    onClick = { tab = index },
                                    icon = { Icon(icon, contentDescription = label) },
                                    label = { Text(label) },
                                )
                            }
                        }
                    },
                ) { padding ->
                    when (tab) {
                        0 -> AboutScreen(padding)
                        1 -> SkillsScreen(padding)
                        2 -> ProjectsScreen(padding)
                        else -> ContactScreen(padding)
                    }
                }
            }
        }
    }
}
