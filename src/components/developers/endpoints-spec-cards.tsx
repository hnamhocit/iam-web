"use client";

import { useState } from "react";
import { AuthorizeEndpointCard } from "./endpoints/authorize-card";
import { DiscoveryEndpointCard } from "./endpoints/discovery-card";
import { LogoutEndpointCard } from "./endpoints/logout-card";
import { TokenEndpointCard } from "./endpoints/token-card";
import { UserinfoEndpointCard } from "./endpoints/userinfo-card";

export function EndpointsSpecCards({ gatewayUrl }: { gatewayUrl?: string }) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6">
      <AuthorizeEndpointCard copiedKey={copiedKey} onCopy={copy} gatewayUrl={gatewayUrl} />
      <TokenEndpointCard copiedKey={copiedKey} onCopy={copy} gatewayUrl={gatewayUrl} />
      <UserinfoEndpointCard copiedKey={copiedKey} onCopy={copy} gatewayUrl={gatewayUrl} />
      <LogoutEndpointCard copiedKey={copiedKey} onCopy={copy} gatewayUrl={gatewayUrl} />
      <DiscoveryEndpointCard copiedKey={copiedKey} onCopy={copy} gatewayUrl={gatewayUrl} />
    </div>
  );
}
