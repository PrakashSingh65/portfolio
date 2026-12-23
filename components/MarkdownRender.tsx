"use client";

import MDEditor from "@uiw/react-md-editor";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function MarkdownRender({ content }: { content: string }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return null;
  }

  return (
    <div data-color-mode="dark" className="editorial-prose">
      <MDEditor.Markdown
        source={content}
        style={{ background: "transparent", color: "#d6d3cd" }}
      />
    </div>
  );
}
