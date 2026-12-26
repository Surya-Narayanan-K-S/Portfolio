import { AttenixAnalytics, AttenixDashboard, AttenixRoles } from "./AttenixScreens";
import { BeatflowLibrary, BeatflowLyrics, BeatflowPlayer } from "./BeatflowScreens";
import { V2VAlerts, V2VPrototype, V2VTelemetry } from "./V2VScreens";
/** The three screens of a project (left, middle, right) and a name for each. */
export const SCREENS = {
    attenix: [
        { name: "Role-based access & periods", Screen: AttenixRoles },
        { name: "Student & faculty dashboard", Screen: AttenixDashboard },
        { name: "Institutional attendance analytics", Screen: AttenixAnalytics },
    ],
    "v2v-connect": [
        { name: "V2V link & environment modes", Screen: V2VTelemetry },
        { name: "Real-time collision alerts", Screen: V2VAlerts },
        { name: "Virtual PoC telemetry log", Screen: V2VPrototype },
    ],
    beatflow: [
        { name: "Offline library & Liquid Glass UI", Screen: BeatflowLibrary },
        { name: "Now playing & Audio DSP", Screen: BeatflowPlayer },
        { name: "Synchronized karaoke lyrics", Screen: BeatflowLyrics },
    ],
};
