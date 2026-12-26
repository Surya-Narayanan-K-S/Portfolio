"use client";
import { Component } from "react";
/** Contains a failed scene or asset so the rest of the site keeps working. */
export class SceneBoundary extends Component {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    componentDidCatch(error) {
        console.error("[stage]", error);
    }
    render() {
        return this.state.failed ? this.props.fallback : this.props.children;
    }
}
