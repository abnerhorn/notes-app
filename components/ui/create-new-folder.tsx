"use client";

import { Button } from "./button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Folder } from "@/app/types/Folder";
import { useState } from "react";

export function NewFolder() {

    const [isSubmitting, setSubmitting] = useState(false)
    const router = useRouter();

    async function createEmptyFolder() {

        try {
            setSubmitting(true);
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/folders`, {method: "POST"})
            if (!res.ok) {
                throw new Error("Failed to create folder")
            }

            const newFolder: Folder = await res.json();

            router.push(`/folders/${newFolder.id}`);
            router.refresh();

        } catch (err) {
            alert(err)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Button size="sm" variant="ghost" className="w-fit cursor-pointer" disabled={isSubmitting} onClick={createEmptyFolder}>
            {isSubmitting ? (
                <>
                    Creating...
                </>
            ) : (
                <>
                    <Plus className="h-4 w-4" />
                    New folder
                </>
            )}
        </Button>
    )
}