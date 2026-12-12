"use client";
import * as React from "react";
import { FilePlus, FolderGit2, Moon, Palette, Settings, Sun, UserPlus } from "lucide-react";
import { CommandMenuPro, type Command } from "@/components/ui/command-menu-pro";

export default function CommandMenuProDemo() {
  const [last, setLast] = React.useState("");
  const run = (name: string) => () => setLast(name);
  const commands: Command[] = [
    { id: "new-file", label: "New file", group: "Create", icon: <FilePlus />, shortcut: ["⌘", "N"], onSelect: run("New file") },
    { id: "invite", label: "Invite teammate", group: "Create", icon: <UserPlus />, keywords: ["add", "member"], onSelect: run("Invite teammate") },
    { id: "repo", label: "Open repository", group: "Go to", icon: <FolderGit2 />, shortcut: ["G", "R"], onSelect: run("Open repository") },
    { id: "settings", label: "Settings", group: "Go to", icon: <Settings />, shortcut: ["⌘", ","], onSelect: run("Settings") },
    { id: "theme", label: "Change theme…", group: "Preferences", icon: <Palette />, children: [
      { id: "theme-light", label: "Light", icon: <Sun />, onSelect: run("Light theme") },
      { id: "theme-dark", label: "Dark", icon: <Moon />, onSelect: run("Dark theme") },
    ] },
  ];
  return (
    <div className="grid justify-items-center gap-3">
      <CommandMenuPro commands={commands} recentsKey="odiaui:demo-recents" />
      <p className="h-4 text-xs text-muted-foreground">{last ? `Ran: ${last}` : "Click, or press ⌘K / Ctrl+K."}</p>
    </div>
  );
}
