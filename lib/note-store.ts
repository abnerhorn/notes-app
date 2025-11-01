import { query } from "./db";
import { Note } from "@/app/types/Note";
import { Folder } from "@/app/types/Folder";


export async function getAllNotes() {
    try{
        const {rows} = await query("SELECT * FROM notes ORDER BY id");
        return rows as Note[];
    } catch(err){
        return [];
    }
}

export async function getFolderNotes(input: Pick<Folder, "id">) {
    try{
        const {rows} = await query("SELECT * FROM notes WHERE folder_id = $1 ORDER BY id", [input.id]);
        return rows as Note[];
    } catch(err){
        return [];
    }
}

export async function createNote(input: Pick<Note, "title" | "content" | "folder_id">) {

    const creation_date = new Date().toISOString().split('T')[0]

    try{
        const {rows} = await query("INSERT INTO notes (title, creation_date, content, folder_id) VALUES ($1, $2, $3, $4) RETURNING *", [input.title, creation_date, input.content, input.folder_id]);
        return rows[0] as Note;
    } catch(err){
        return("Failed to create note in DB");
    }


}

export async function getNoteByID(id: number) {
    try {
        const { rows } = await query("SELECT * FROM notes WHERE ID = $1", [id]);
        return rows[0] as Note;
    } catch(err){
        return("Note not found");
    }

}

// ideally, should separate editing each input. Will keep it this way for now.
export async function editNote(input: Pick<Note, "id" | "title" | "content" | "folder_id">){
    try{
        const {rows} = await query(
            "UPDATE notes SET title = $2, content = $3, folder_id = $4 WHERE ID = $1 RETURNING *",
            [input.id, input.title, input.content, input.folder_id]
        )
        return rows[0] as Note;
    } catch(err){
        return("Failed to edit the note")
    }
}

export async function deleteNote(input: Pick<Note, "id">){
    try{
        const {rows} = await query(
            "DELETE FROM notes where ID = $1",
            [input.id]
        )
        return rows;
    } catch(err){
        return("Failed to delete")
    }
    
}
