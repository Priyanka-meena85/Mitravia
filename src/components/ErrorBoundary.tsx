"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; label?: string; className?: string };

/** Contains a crash in one widget (chat card, live preview) so the rest of the page keeps working. */
export default class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("[widget-error]", this.props.label ?? "widget", error.name);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="status" className={`grid place-items-center rounded-2xl border border-white/10 p-6 text-center text-sm text-fog ${this.props.className ?? ""}`}>
        <div>
          <p>{this.props.label ?? "This section"} is temporarily unavailable.</p>
          <button type="button" onClick={() => this.setState({ failed: false })} className="mt-3 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 font-semibold text-white">
            Try again
          </button>
        </div>
      </div>
    );
  }
}
