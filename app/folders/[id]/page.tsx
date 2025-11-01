import { NoteList } from "@/components/ui/note-list";
import { SearchBar } from "@/components/ui/search-bar";
import { Folder } from "@/app/types/Folder";
import FolderEditor from "@/components/ui/folder-editor";
import DeleteFolder from "@/components/ui/delete-folder";

export default async function FolderPage({ params }: { params: Promise<{ id: string }> }) {


  const { id } = await params;

  async function getFolder() {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/folders`)
      const folders: Folder[] = await res.json()
      const folder = folders.find((folder) => folder.id === Number(id));
      if (folder) return folder;
      else throw new Error("")
    } catch (err) {
      return {} as Folder
    }
  }


  const folder: Folder = await getFolder()

  return (
    <div className="flex flex-col items-center w-full">

      <div className="flex flex-col w-full max-w-[800px] gap-6 p-4">

        <FolderEditor folder={folder} />

        <SearchBar />
        <NoteList folder_id={id} />
        <DeleteFolder id={id}/>

      </div>

    </div>
  );
}
