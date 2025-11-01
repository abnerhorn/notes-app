import { createFolder, getAllFolders } from "@/lib/folder-store";
import { NextResponse } from "next/server";

export async function GET() {
    try{
        const folders = await getAllFolders();

        return NextResponse.json(folders, {status: 200});
    } catch(err){
        return NextResponse.json({error: "Couldn't fetch notes"}, {status: 500});
    }
}

export async function POST() {
    try{
        const new_folder = await createFolder();
        return NextResponse.json(new_folder, {status: 200});
    } catch(err){
        return NextResponse.json({error: "API failed to create note"}, {status: 500})
    }
    
}