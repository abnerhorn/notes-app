import { getAllNotes, createNote, getFolderNotes } from "@/lib/note-store";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest){

    try{
        const Notes = await getAllNotes();

        if (!Notes){
            return NextResponse.json({message : "No notes found"}, {status : 201});
        }

        return NextResponse.json(Notes, {status: 200});   

    } catch(err) {
        return NextResponse.json({error: "Internal server error"}, {status: 500});
    }
}

export async function POST(req: NextRequest) {
    const body = await req.json();
    const {title, content, folder_id} = body;

    try{
        const newNote = await createNote({title, content, folder_id});
        return NextResponse.json(newNote, {status: 200});  
    } catch(err) {
        return NextResponse.json({error: "Internal server error"}, {status: 500})
    }
    
}