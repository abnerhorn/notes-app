"use client";

import { Button } from "./button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Note } from "@/app/types/Note";
import { useState } from "react";

export function NewNote({ folder_id }: { folder_id: string | null }) {

    const [isSubmitting, setSubmitting] = useState(false)
    const router = useRouter();

    async function createEmptyNote() {


        try {
            setSubmitting(true);
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_URL}/api/notes`, {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ title: "New note", content: "", folder_id: folder_id ?? null })
            })
            if (!res.ok) {
                throw new Error("Failed to create note")
            }

            const newNote: Note = await res.json();

            router.push(`/notes/${newNote.id}`);
            router.refresh();

        } catch (err) {
            alert(err)
        } finally {
            setSubmitting
        }
    }

    return (
        <Button disabled={isSubmitting} onClick={createEmptyNote} className="hover:cursor-pointer" size="sm">
            {isSubmitting ? (
                <>
                    Creating...
                </>
            ) : (
                <>
                    <Plus className="h-4 w-4" />
                    New note
                </>
            )}
        </Button>
    )
}