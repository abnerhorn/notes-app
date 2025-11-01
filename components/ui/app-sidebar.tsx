import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"

import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar"

import * as LucideIcons from "lucide-react" 
import { Button } from "./button"
import { Folder } from "@/app/types/Folder";
import type { LucideIcon } from "lucide-react";
import { NewFolder } from "./create-new-folder";

const ICONS = (LucideIcons as unknown as Record<string, LucideIcon>)

function getIcon(string: string): LucideIcon{
    return ICONS[string]
}


export async function AppSidebar() {

    try{
        const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/folders`, {cache: "no-store"});
        const folders = await res.json();

        if(!res.ok) throw new Error("Failed to load folders")

        return (
            <Sidebar>
                <SidebarHeader>
                    <div className="flex flex-row items-center gap-3 bg-neutral-800 p-2 rounded-md">
                        <p>👋</p>
                        <h6 className="text-xs font-semibold text-foreground">Hey, Abner</h6>
                    </div>
                </SidebarHeader>
    
                <SidebarContent>
    
                    <SidebarGroup className="mt-4">
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <a href="/">
                                        <LucideIcons.Home/>
                                        <span>All notes</span>
                                    </a>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
    
                    <SidebarGroup>
                        <SidebarGroupLabel>Folders</SidebarGroupLabel>
                        <SidebarMenu>
                            {folders.map((folder: Folder) => {
                                const Icon = getIcon(folder.icon)
                                return (
                                    <SidebarMenuItem key={folder.title}>
                                        <SidebarMenuButton asChild>
                                            <a href={`/folders/${folder.id}`}>
                                                <Icon />
                                                <span>{folder.title}</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                            )})}
                        </SidebarMenu>
                        <div className="mt-2">
                            <NewFolder/>
                        </div>
                    </ SidebarGroup>
    
                </SidebarContent>
    
                <SidebarFooter>
                    <Button size="sm" variant="outline" className="text-red-400 hover:text-red-300 cursor-pointer">Sign out</Button>
                </ SidebarFooter>
            </Sidebar>
        )
    } catch(err){
        return(
            <Sidebar>
                <SidebarHeader>
                    <div className="flex flex-row items-center gap-2 bg-neutral-800 p-2 rounded-md">
                        <Avatar className="size-7 bg-slate-500 rounded-4xl">
                            <AvatarImage src="https://github.com/shadcn.png" className="rounded-4xl" />
                            <AvatarFallback className="flex justify-center items-center">AH</AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-sm text-neutral-200">Abner Horn</span>
                    </div>
                </SidebarHeader>
    
                <SidebarContent>
    
                    <SidebarGroup className="mt-4">
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <a href="/">
                                        <LucideIcons.Home/>
                                        <span>All notes</span>
                                    </a>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroup>
    
                    <SidebarGroup>
                        <SidebarGroupLabel>Folders</SidebarGroupLabel>
                            <p>Failed to load folders</p>
                        <div className="mt-2">
                            <Button size="sm" variant="ghost" className="w-fit cursor-pointer"><LucideIcons.Plus />New folder</Button>
                        </div>
                    </ SidebarGroup>
    
                </SidebarContent>
    
                <SidebarFooter>
                    <Button size="sm" variant="outline" className="text-red-400 hover:text-red-300 cursor-pointer">Sign out</Button>
                </ SidebarFooter>
            </Sidebar>
        )
    }
    
}