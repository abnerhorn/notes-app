import { NextResponse } from "next/server"; 
import { deleteNote, editNote, getNoteByID } from "@/lib/note-store";
import { Note } from "@/app/types/Note";

export async function GET(_req: Request,{params}:{params: Promise<{id: string}>}){
    const {id} = await params;
    try{
        const Note = await getNoteByID(Number(id))
        return NextResponse.json(Note, {status: 200});
    } catch(err) {
        return NextResponse.json({error: "Failed to load note"}, {status: 500});
    }
}

export async function PATCH(_req: Request, {params}:{params: Promise<{id:string | number}>}){
    const {title, content, folder_id} = await _req.json();
    let {id} = await params;
    id = Number(id);
    try{
        const updatedNote: Note | string = await editNote({id, title, content, folder_id})
        return NextResponse.json(updatedNote, {status:200})
    } catch(err){
        return NextResponse.json({error: "Failed to edit note"}, {status: 500})
    }
}

export async function DELETE(_req: Request, {params} : {params: Promise<{id: string | number}>}){

    let { id } = await params;
    id = Number(id);

    try {
        deleteNote({id})
        return NextResponse.json("Note deleted successfully", {status: 200});
    } catch(err){
        return NextResponse.json("Failed to delete note", {status: 500})
    }

}