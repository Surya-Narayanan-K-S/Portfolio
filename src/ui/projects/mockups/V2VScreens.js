import { Icon } from "../icons";
import { Lines, Phone } from "./Phone";
/** V2V Connect: L&T TECHgium 10th Edition Top 200 prototype views. */
const Brand = () => (<p className="ph-brand">
        V2V <b>Connect</b>
    </p>);
export function V2VTelemetry() {
    return (<Phone tone="civicpulse">
            <Brand />
            <h4>Active V2V Link</h4>
            <div className="ph-rows">
                <span data-on>
                    <Icon name="bolt"/>
                    Transceiver Online · Low Latency
                </span>
                <span>
                    <Icon name="shield"/>
                    Collision Prevention Active
                </span>
                <span>
                    <Icon name="pin"/>
                    Blind-Spot Proximity Monitoring
                </span>
            </div>
            <h4>Environment mode</h4>
            <div className="ph-chips">
                {["Low Visibility", "Blind Curve", "Convoy", "Industrial"].map((m, i) => (<span key={m} data-on={i === 1 || undefined}>
                        {m}
                    </span>))}
            </div>
        </Phone>);
}
export function V2VAlerts() {
    return (<Phone tone="civicpulse">
            <Brand />
            <p className="ph-hello">
                TECHgium® 10th Ed. <b>Top 200</b>
            </p>
            <div className="ph-call">
                <Icon name="bell"/>
                <span>
                    <b>Proximity Warning</b>
                    Approaching vehicle beyond curve
                </span>
                <em>Alert</em>
            </div>
            <h4>Safety telemetry</h4>
            <div className="ph-ready">
                <svg viewBox="0 0 60 60" aria-hidden>
                    <circle cx="30" cy="30" r="24"/>
                    <circle cx="30" cy="30" r="24" pathLength={100} strokeDasharray="94 100"/>
                    <path d="M22 31l6 6 11-13"/>
                </svg>
                <ul>
                    {[["Link Stability", 94], ["Packet Integrity", 91], ["Alert Speed", 96], ["Range Margin", 82]].map(([n, w]) => (<li key={n}>
                            <span>{n}</span>
                            <b>
                                <i style={{ width: `${w}%` }}/>
                            </b>
                        </li>))}
                </ul>
            </div>
        </Phone>);
}
export function V2VPrototype() {
    return (<Phone tone="civicpulse">
            <Brand />
            <div className="ph-top">
                <Icon name="flag"/>
                <span>Virtual PoC Round</span>
                <em>SREC EEE</em>
            </div>
            <div className="ph-question">
                <span>Hardware + Software Integration</span>
                <Lines of={[90, 84, 72]}/>
            </div>
            <div className="ph-answer">
                <em>Jury evaluation log</em>
                <Lines of={[95, 80, 74]}/>
            </div>
            <p className="ph-button">Run Diagnostics</p>
        </Phone>);
}
