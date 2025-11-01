"use client"

import { Button } from "./button";
import { Input } from "./input"
import { Textarea } from "./textarea"
import { useMemo, useState } from "react"
import { Note } from "@/app/types/Note";
import { useRouter } from "next/navigation";
import { Trash } from "lucide-react";
import { Folder } from "@/app/types/Folder";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "./select";




export function NoteEditor({ note, folders }: { note: Note, folders: Folder[] }) {

    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);
    const [folderId, setFolderId] = useState<number | null>(note.folder_id)
    const [lastStatus, updateStatus] = useState("Not changed");
    const router = useRouter();

    console.log(folderId)
    async function deleteNote() {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/notes/${note.id}`, { method: "DELETE" })
            if (!res.ok) throw new Error("Couldn't delete");
            router.push("/")
            router.refresh()

        } catch (err) {
            alert(err);
        }
    }

    async function autoSave(title: string, content: string, folder_id: string) {

        try {
            updateStatus("Saving...")
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/notes/${note.id}`,
                {
                    method: "PATCH",
                    headers: { "Content-type": "application/json" },
                    body: JSON.stringify({ title, content, folder_id })
                })

            if (!res.ok) {
                throw new Error("Failed to create note")
            }

        } catch (err) {
            updateStatus("Failed to save")
        } finally {
            updateStatus("Saved")
        }
    }

    function debounce(func: (...args: any[]) => void, delay: number) {
        let timer: NodeJS.Timeout;

        return (
            ((...args: any[]) => {
                clearTimeout(timer);
                timer = setTimeout(() => { func(...args) }, delay)
            })
        )

    }

    function getFolderString(id: number) {
        const folder: Folder | undefined = folders.find(folder => folder.id === id)
        if (folder) return folder.title;
        else return "Folder not found";
    }


    const debouncedAutoSave = useMemo(() => debounce(autoSave, 1000), [])

    return (
        <div className="flex flex-col items-center w-full">

            <div className="flex flex-col w-full max-w-[800px] gap-2">

                <div className="flex flex-row justify-between items-center px-1">
                    <Select onValueChange={(value) => { const newFolderId = Number(value); setFolderId(newFolderId); debouncedAutoSave(title, content, newFolderId) }}>
                        <SelectTrigger>
                            <SelectValue placeholder={folderId ? `${getFolderString(folderId)}` : "No folder"}>{folderId ? `${getFolderString(folderId)}` : "No folder"}</SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                            {folders.map((folder) => <SelectItem key={folder.id} value={`${folder.id}`}>{`${folder.title}`}</SelectItem>)}
                        </SelectContent>
                    </Select>

                    <div className="flex flex-row gap-2 items-center">

                        <p className="text-xs px-6 py-6  text-neutral-400">{`${lastStatus}`}</p>

                        <Button variant="outline" onClick={deleteNote} size="icon-sm" aria-label="Submit">
                            <Trash />
                        </Button>

                    </div>

                </div>


                <div className="bg-neutral-900 border-1 rounded-2xl flex flex-col w-full gap-6 px-6 py-5">
                    <form className="flex flex-col gap-6">
                        <Input
                            type="text"
                            className="!bg-transparent !text-xl !p-0 border-none focus-visible:ring-0 focus-visible:ring-offset-0 font-semibold text-foreground shadow-none"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => { const newTitle = e.target.value; setTitle(newTitle); debouncedAutoSave(newTitle, content, folderId) }} />

                        <Textarea
                            placeholder="Content"
                            className="!bg-transparent !p-0 resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0  text-foreground shadow-none"
                            value={content}
                            onChange={(e) => { const newContent = e.target.value; setContent(newContent); debouncedAutoSave(title, newContent, folderId) }}
                        />
                    </form>

                </div>
            </div>
        </div>
    )

}