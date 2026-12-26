import { Icon } from "../icons";
import { Lines, Phone } from "./Phone";
/** ATTENIX: period-wise attendance, student/faculty dashboard, and institutional analytics. */
const Brand = () => (<p className="ph-brand">
        ATTEN<b>IX</b>
    </p>);
export function AttenixRoles() {
    return (<Phone tone="skillsetu">
            <Brand />
            <h4>Portal role</h4>
            <div className="ph-rows">
                {["Student", "Faculty", "Administrator"].map((r, i) => (<span key={r} data-on={i === 1 || undefined}>
                        <Icon name={["people", "book", "shield"][i]}/>
                        {r}
                    </span>))}
            </div>
            <h4>Today&apos;s periods</h4>
            <div className="ph-chips">
                {["P1 · Power Systems", "P2 · Embedded IoT", "P3 · AI & ML", "P4 · Control Lab"].map((p, i) => (<span key={p} data-on={i === 0 || undefined}>
                        {p}
                    </span>))}
            </div>
        </Phone>);
}
export function AttenixDashboard() {
    return (<Phone tone="skillsetu">
            <Brand />
            <p className="ph-hello">
                Every Presence. <b>Connected.</b>
            </p>
            <div className="ph-call">
                <Icon name="calendar"/>
                <span>
                    <b>Period-Wise Sync</b>
                    Centralized academic attendance
                </span>
                <em>Mark</em>
            </div>
            <h4>Subject attendance</h4>
            <div className="ph-ready">
                <svg viewBox="0 0 60 60" aria-hidden>
                    <circle cx="30" cy="30" r="24"/>
                    <circle cx="30" cy="30" r="24" pathLength={100} strokeDasharray="88 100"/>
                    <path d="M22 31l6 6 11-13"/>
                </svg>
                <ul>
                    {[["Embedded & IoT", 92], ["Power Systems", 88], ["AI / ML", 85], ["Web Tech", 94]].map(([n, w]) => (<li key={n}>
                            <span>{n}</span>
                            <b>
                                <i style={{ width: `${w}%` }}/>
                            </b>
                        </li>))}
                </ul>
            </div>
        </Phone>);
}
export function AttenixAnalytics() {
    return (<Phone tone="skillsetu">
            <Brand />
            <div className="ph-top">
                <Icon name="chart"/>
                <span>Department Analytics</span>
                <em>Live</em>
            </div>
            <div className="ph-question">
                <span>Role-Based Access · ETA HELIX</span>
                <Lines of={[92, 78, 86]}/>
            </div>
            <div className="ph-answer">
                <em>Report summary</em>
                <Lines of={[94, 82, 68]}/>
            </div>
            <p className="ph-button">Export Attendance Report</p>
        </Phone>);
}
