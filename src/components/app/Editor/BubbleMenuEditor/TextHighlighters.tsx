import { Editor } from "@tiptap/react";
import { CaseUpper, PaintBucket } from "lucide-react";
import { HighlighterOption } from "./HighlighterOption";
import { colors } from "@/styles/colors";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";

interface TextHighlightersProps {
  editor: Editor;
}

export function TextHighlighters({ editor }: TextHighlightersProps) {
  const [popoverIsOpen, setPopoverIsOpen] = useState(false);
  return (
    <Popover onOpenChange={setPopoverIsOpen} open={popoverIsOpen}>
      <PopoverTrigger asChild>
        <button
          onPointerDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          type="button"
          className="p-2 text-sm flex items-center justify-center gap-1.5 leading-none font-medium ease-in-out duration-300"
        >
          <PaintBucket className="w-4 h-4" color="white" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="mt-2 rounded-md shadow-2xl overflow-x-hidden overflow-y-auto scrollbar max-h-80 p-0 text-text100 w-60"
      >
        <span className="p-2 text-xs opacity-60 text-white">Cor do texto</span>
        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={!editor.isActive("textStyle")}
          handler={() => editor.chain().focus().unsetColor().run()}
          label={<span className="text-white">Padrão</span>}
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.black,
          })}
          handler={() => editor.chain().focus().setColor(colors.black).run()}
          label={<span className="text-black p-0.5 rounded-sm">Preto</span>}
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.white,
          })}
          handler={() => editor.chain().focus().setColor(colors.white).run()}
          label={<span className="text-white p-0.5 rounded-sm">Branco</span>}
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance10,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance10).run()
          }
          label={
            <span
              style={{
                color: colors.importance10,
              }}
              className="p-0.5 rounded-sm"
            >
              Roxo escuro
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance9,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance9).run()
          }
          label={
            <span
              style={{
                color: colors.importance9,
              }}
              className="p-0.5 rounded-sm"
            >
              Lilas
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance8,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance8).run()
          }
          label={
            <span
              style={{
                color: colors.importance8,
              }}
              className="p-0.5 rounded-sm"
            >
              Vermelho
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance7,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance7).run()
          }
          label={
            <span
              style={{
                color: colors.importance7,
              }}
              className="p-0.5 rounded-sm"
            >
              Pink
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance6,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance6).run()
          }
          label={
            <span
              style={{
                color: colors.importance6,
              }}
              className="p-0.5 rounded-sm"
            >
              Rosa
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance5,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance5).run()
          }
          label={
            <span
              style={{
                color: colors.importance5,
              }}
              className="p-0.5 rounded-sm"
            >
              Laranja
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance4,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance4).run()
          }
          label={
            <span
              style={{
                color: colors.importance4,
              }}
              className="p-0.5 rounded-sm"
            >
              Amarelo
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance3,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance3).run()
          }
          label={
            <span
              style={{
                color: colors.importance3,
              }}
              className="p-0.5 rounded-sm"
            >
              Verde escuro
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance2,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance2).run()
          }
          label={
            <span
              style={{
                color: colors.importance2,
              }}
              className="p-0.5 rounded-sm"
            >
              Verde claro
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("textStyle", {
            color: colors.importance1,
          })}
          handler={() =>
            editor.chain().focus().setColor(colors.importance1).run()
          }
          label={
            <span
              style={{
                color: colors.importance1,
              }}
              className="p-0.5 rounded-sm"
            >
              Azul
            </span>
          }
        />

        <span className="p-2 text-xs opacity-60 text-white">Fundo</span>
        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={!editor.isActive("highlight")}
          handler={() => editor.chain().focus().unsetHighlight().run()}
          label={<span className="bg-white p-0.5 rounded-sm">Padrão</span>}
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.black,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.black })
              .run()
          }
          label={<span className="bg-black p-0.5 rounded-sm">Preto</span>}
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.white,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.white })
              .run()
          }
          label={<span className="bg-white p-0.5 rounded-sm">Branco</span>}
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance10,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance10 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance10,
              }}
              className="p-0.5 rounded-sm"
            >
              Roxo escuro
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance9,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance9 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance9,
              }}
              className="p-0.5 rounded-sm"
            >
              Lilas
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance8,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance8 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance8,
              }}
              className="p-0.5 rounded-sm"
            >
              Vermelho
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance7,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance7 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance7,
              }}
              className="p-0.5 rounded-sm"
            >
              Pink
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance6,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance6 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance6,
              }}
              className="p-0.5 rounded-sm"
            >
              Rosa
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance5,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance5 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance5,
              }}
              className="p-0.5 rounded-sm"
            >
              Laranja
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance4,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance4 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance4,
              }}
              className="p-0.5 rounded-sm"
            >
              Amarelo
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance3,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance3 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance3,
              }}
              className="p-0.5 rounded-sm"
            >
              Verde escuro
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance2,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance2 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance2,
              }}
              className="p-0.5 rounded-sm"
            >
              Verde claro
            </span>
          }
        />

        <HighlighterOption
          icon={<CaseUpper className="w-4 h-4" color="white" />}
          isActive={editor.isActive("highlight", {
            color: colors.importance1,
          })}
          handler={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: colors.importance1 })
              .run()
          }
          label={
            <span
              style={{
                background: colors.importance1,
              }}
              className="p-0.5 rounded-sm"
            >
              Azul
            </span>
          }
        />
      </PopoverContent>
    </Popover>
  );
}
