"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export default function WorkspaceRedirectForm() {
  const [workspace, setWorkspace] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entry = workspace.trim();

    if (!entry) {
      setError("Enter your workspace name or domain to continue.");
      return;
    }

    const hasProtocol = /^https?:\/\//i.test(entry);
    const address = hasProtocol ? entry : `https://${entry.includes(".") ? entry : `${entry}.bikretax.com`}`;

    try {
      const destination = new URL(address);
      if (destination.protocol !== "https:" && destination.protocol !== "http:") {
        throw new Error("Unsupported protocol");
      }
      if (destination.hostname === "localhost" || destination.hostname.endsWith(".localhost")) {
        destination.protocol = "http:";
      }
      destination.pathname = "/login";
      destination.search = "";
      destination.hash = "";
      window.location.assign(destination.toString());
    } catch {
      setError("Enter a workspace name or a valid domain, such as maple.bikretax.com.");
    }
  }

  return (
    <form className="workspace-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="workspace">Workspace name or domain</label>
      <div className="workspace-input-wrap"><input id="workspace" name="workspace" autoComplete="url" value={workspace} onChange={(event) => { setWorkspace(event.target.value); setError(""); }} placeholder="your-store or your-store.bikretax.com" aria-describedby={error ? "workspace-error" : "workspace-hint"} /><span className="workspace-input-icon">↗</span></div>
      {error ? <p className="workspace-error" id="workspace-error" role="alert">{error}</p> : <p className="workspace-hint" id="workspace-hint">Enter your workspace name or full tenant domain.</p>}
      <button className="button button-dark workspace-submit" type="submit">Continue to workspace <ArrowRight size={16} /></button>
    </form>
  );
}
