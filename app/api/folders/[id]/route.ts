import { getFolderNotes } from "@/lib/note-store";
import { NextRequest, NextResponse } from "next/server";
import { Note } from "@/app/types/Note";
import { deleteFolder, updateFolder } from "@/lib/folder-store";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string | number }> }) {

    let { id } = await params;
    id = Number(id);

    try {
        const notes: Note[] = await getFolderNotes({ id });
        return NextResponse.json(notes, { status: 200 });
    } catch (err) {
        return NextResponse.json("Failed to load folder notes", { status: 500 });
    }
}

export async function PATCH(_req: NextRequest) {
    try {
        const { id, title, icon } = await _req.json();
        const updatedFolder = await updateFolder({ id, title, icon });
        return NextResponse.json(updatedFolder, { status: 200 });
    } catch (err) {
        return NextResponse.json("Failed to update note", {status: 500});
    }

}

export async function DELETE(_req: NextRequest, {params} : {params : Promise<{id: string | number}>}){
    let {id} = await params;
    id = Number(id);

    try{
        deleteFolder({id});
        return NextResponse.json("Folder deleted successfully", {status: 200});
    } catch(err){
        return NextResponse.json("Failed to delete", {status: 500});
    }

}