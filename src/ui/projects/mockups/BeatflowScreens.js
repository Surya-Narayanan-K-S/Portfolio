import { Icon } from "../icons";
import { Lines, Phone } from "./Phone";
/** Beatflow: Liquid Glass UI, synchronized karaoke lyrics, and Audio DSP. */
const Brand = () => (<p className="ph-brand">
        Beat<b>flow</b>
    </p>);
export function BeatflowPlayer() {
    return (<Phone>
            <Brand />
            <p className="ph-hello">
                Liquid Glass. <b>Pure Sound.</b>
            </p>
            <div className="ph-call">
                <Icon name="spark"/>
                <span>
                    <b>Now Playing · Ad-Free</b>
                    Artist Canvas &amp; Material You
                </span>
                <em>DSP</em>
            </div>
            <h4>Audio DSP &amp; Equalizer</h4>
            <div className="ph-ready">
                <svg viewBox="0 0 60 60" aria-hidden>
                    <circle cx="30" cy="30" r="24"/>
                    <circle cx="30" cy="30" r="24" pathLength={100} strokeDasharray="82 100"/>
                    <path d="M22 31l6 6 11-13"/>
                </svg>
                <ul>
                    {[["60Hz Bass", 76], ["230Hz Warmth", 64], ["910Hz Vocal", 84], ["14kHz Air", 78]].map(([n, w]) => (<li key={n}>
                            <span>{n}</span>
                            <b>
                                <i style={{ width: `${w}%` }}/>
                            </b>
                        </li>))}
                </ul>
            </div>
        </Phone>);
}
export function BeatflowLyrics() {
    return (<Phone>
            <Brand />
            <div className="ph-top">
                <Icon name="chat"/>
                <span>Synced Karaoke Lyrics</span>
                <em>Live</em>
            </div>
            <div className="ph-question">
                <span>Real-time lyric synchronization</span>
                <Lines of={[88, 94, 62]}/>
            </div>
            <div className="ph-answer">
                <em>ShazamKit recognition</em>
                <Lines of={[92, 76, 80]}/>
            </div>
            <p className="ph-button">Download for Offline</p>
        </Phone>);
}
export function BeatflowLibrary() {
    return (<Phone>
            <Brand />
            <h4>Features</h4>
            <div className="ph-rows">
                <span data-on>
                    <Icon name="brush"/>
                    Apple-inspired Liquid Glass UI
                </span>
                <span>
                    <Icon name="upload"/>
                    Offline Downloads
                </span>
                <span>
                    <Icon name="bolt"/>
                    Kotlin &amp; Jetpack Compose
                </span>
            </div>
            <h4>Theming</h4>
            <div className="ph-chips">
                {["Material You", "Glass Blur", "Artist Canvas"].map((t, i) => (<span key={t} data-on={i === 0 || undefined}>
                        {t}
                    </span>))}
            </div>
        </Phone>);
}
