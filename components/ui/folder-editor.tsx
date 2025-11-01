"use client";

import { Folder } from "@/app/types/Folder"
import { NewNote } from "./create-new-note"
import { useMemo, useState } from "react";
import * as LucideIcons from "lucide-react";
import { LucideIcon } from "lucide-react";
import { Input } from "./input";
import { debounce } from "@/lib/utils";
import { IconPicker } from "./icon-picker";
import { IconName } from "./icon-picker";

const ICONS = (LucideIcons as unknown as Record<string, LucideIcon>)

// "NotebookPen" -> "notebook-pen"
export function toIconName(str: string): string {
    return str
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2") 
      .toLowerCase() as IconName;
  }
  
// "notebook-pen" -> "NotebookPen"
export function toPascal(str: string | IconName): string {
    let string = String(str)
    return string
      .split("-")
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join("");
  }
  

export default function FolderEditor({ folder }: { folder: Folder }) {

    const [title, setTitle] = useState(folder.title);
    const [icon, setIcon] =  useState<IconName>(toIconName(folder.icon) as IconName);
    const [status, updateStatus] = useState("Not changed");
    const id = folder.id

    async function autoSave(title: string, icon: string | IconName) {

        icon = toPascal(icon)

        try {
            updateStatus("Saving...");
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/folders/${folder.id}`,
                {
                    method: "PATCH",
                    headers: {"Content-type" : "application/json"},
                    body: JSON.stringify({id, title, icon})
                }
            );
            if (!res.ok) throw new Error();
            updateStatus("Saved");
        } catch (err) {
            updateStatus("Failed to save")
        } 
    }

    const debouncedAutoSave = useMemo(() => debounce(autoSave, 1000), [])

    return (
        <div>
            <IconPicker 
                value={icon} 
                onValueChange={
                    (value: IconName) => {
                        const newIcon = value; 
                        setIcon(newIcon); 
                        debouncedAutoSave(title, newIcon)
                        }
                    }
                categorized={true}
            />

            <div className="flex flex-row w-full items-center mt-4">

                <Input
                    type="text"
                    className="!bg-transparent !text-xl !p-0 border-none focus-visible:ring-0 focus-visible:ring-offset-0 font-semibold text-foreground shadow-none"
                    placeholder="Folder title"
                    value={title}
                    onChange={(e) => { const newTitle = e.target.value; setTitle(newTitle); debouncedAutoSave(newTitle, icon) }} />

                <NewNote folder_id={String(folder.id) ?? null} />
            </div>
        </div>
    )
}