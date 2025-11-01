import { Note } from "@/app/types/Note"
import { NoteEditor } from "@/components/ui/note-editor"
import { Folder } from "@/app/types/Folder";

export default async function NotePage({params}:{params: Promise<{id: string}>}){
    try{
        const {id} = await params;
        console.log(id)
        const notes_res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/notes/${id}`)
        const folders_res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/folders`)
        
        const note: Note = await notes_res.json()
        const folders: Folder[] = await folders_res.json()
        
        return(
            <NoteEditor note={note} folders={folders}/>
        )

    } catch(err){
        return(
            <div>
                <p>Couldn't load the note.</p>
            </div>
        )
    }

}