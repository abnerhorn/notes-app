import { Folder } from "@/app/types/Folder";
import { query } from "./db";

export async function getAllFolders() {

    try {
        const { rows } = await query("SELECT * FROM folders ORDER BY id")

        return rows as Folder[]
    } catch(err){
        return []
    }
}

export async function updateFolder(input: Pick<Folder, "id" | "title" | "icon">){
    try {
        const { rows } = await query(
            "UPDATE folders SET title = $2, icon = $3 WHERE id = $1 RETURNING *", 
        [input.id, input.title, input.icon]);

        return rows[0] as Folder;

    } catch(err){
        return ("Failed to update folder");
    }
}

export async function createFolder() {
    try{
        const {rows} = await query(
            "INSERT INTO folders (title, icon) VALUES ('New folder', 'Folder') RETURNING *"
        );
        return rows[0] as Folder;

    }catch(err){
        return "Failed to create note in DB";
    }
}


export async function deleteFolder(input: Pick<Folder, "id">){
    try {
        const { rows } = await query(
            "DELETE FROM folders WHERE id = $1", 
        [input.id]);

        return rows;

    } catch(err){
        return ("Failed to delete folder");
    }
}