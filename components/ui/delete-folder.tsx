"use client";

import { useRouter } from "next/navigation";
import { Button } from "./button";
import { Trash } from "lucide-react";

export default function DeleteFolder({id} : {id: string}) {

    const router = useRouter();
    
    async function handle_delete() {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/folders/${id}`, { method: "DELETE" })
            if (!res.ok) throw new Error("Couldn't delete");
            router.push("/")
            router.refresh()

        } catch (err) {
            alert(err);
        }
    }

    return(
        <Button variant="ghost" className="w-fit" onClick={handle_delete}><Trash /> Delete this folder</Button>
    )
    
}