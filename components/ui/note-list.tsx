import { Note } from "@/app/types/Note";
import { Card, CardDescription, CardTitle } from "./card";
import Link from "next/link";

export async function NoteList({folder_id} : {folder_id: string | null}) {

    const ROUTE = (folder_id !== null) ? `/api/folders/${folder_id}` : "/api/notes";

    const res = await fetch(`${process.env.NEXT_PUBLIC_URL}${ROUTE}`,{ cache: "no-store" });
    const notes: Note[] = await res.json();

    if (notes.length === 0) {
        return (
            <p className="text-foreground">No notes to display.</p>
        )
    }

    return (
        <div className="flex flex-col gap-2">
            {notes.map((note: Note) => (
                <Link key={`${note.id}`} href={`/notes/${note.id}`}>
                    <Card key={note.id} className="transition gap-2 p-5 bg-zinc-900 hover:bg-zinc-800 hover:cursor-pointer">
                        <CardTitle>{note.title}</CardTitle>
                        <CardDescription>{note.content.length > 144 ? note.content.slice(0, 144) + "..." : note.content}</CardDescription>
                    </Card>
                </Link>
            ))}
        </div>
    )
}