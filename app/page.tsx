import { NoteList } from "@/components/ui/note-list";
import { SearchBar } from "@/components/ui/search-bar";
import { NewNote } from "@/components/ui/create-new-note";

export default function Home() {

  // To enable auto-edit from start:
  // clicking "New note" should create an empty note in the DB
  //     Then, we redirect the user to /note/[new_note_id] and render the editor right there
  

  return (
    <div className="flex flex-col items-center w-full">

      <div className="flex flex-col w-full max-w-[800px] gap-6 p-4">

        <div className="flex flex-row w-full items-center">
          <h1 className="w-full text-xl font-semibold">All notes</h1> 
          <NewNote folder_id={null}/>
        </div>

        <SearchBar />
        <NoteList folder_id={null}/>
      </div>

    </div>
  );
}
