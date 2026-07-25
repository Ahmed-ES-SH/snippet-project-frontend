"use client";

import { getTranslations } from "@/app/helpers/global/getTranslations";

import { CodeEditorMockupProps } from "./types";
import { useTypedAnimation } from "./useTypedAnimation";

import ActivityBar from "./ActivityBar";
import EditorHeader from "./EditorHeader";
import LineNumbers from "./LineNumbers";
import CodeViewport from "./CodeViewport";

export default function CodeEditorMockup({
  locale,
}: CodeEditorMockupProps) {
  const t = getTranslations(locale, "Home") as {
    editor: {
      fileName: string;
      language: string;
    };
  };

  const { typedRef, replay } = useTypedAnimation();

  return (
    <div className="relative group">
      {/* Hover Glow */}
      <div
        className="
          absolute
          inset-0
          rounded-2xl
          bg-solar-orange/5
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Editor */}
      <div
        className="
          relative
          overflow-hidden
          rounded-2xl
          border
          border-outline-muted
          bg-surface-low
        "
      >
        <EditorHeader
          fileName={t.editor.fileName}
          language={t.editor.language}
          onReplay={replay}
        />

        <div className="flex h-[460px]">
          <ActivityBar />

          <LineNumbers />

          <CodeViewport typedRef={typedRef} />
        </div>
      </div>
    </div>
  );
}