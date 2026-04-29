/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { Anime } from "@/lib/anime-store";
import { Genre } from "@/lib/generated/prisma/client";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

export const GenreItem = ({
  genre,
  handleEdit,
  handleDelete,
}: {
  genre: Genre;
  handleEdit: (id: number) => void;
  handleDelete: (id: number) => void;
}) => {
  return (
    <TableRow
      key={genre.id}
      className="border-purple-900/30 hover:bg-purple-900/10"
    >
      <TableCell className="font-medium text-purple-100">
        {genre.title}
      </TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex h-8 w-8 items-center justify-center rounded-md text-purple-300 outline-none transition-colors hover:bg-purple-900/30 hover:text-purple-100 focus-visible:ring-2 focus-visible:ring-purple-500/40">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Actions</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {/* TODO 9: onSelect={() => setEditor({ mode: "edit", anime })} */}
            <DropdownMenuItem
              onClick={() => {
                handleEdit(genre.id);
              }}
              variant="destructive"
            >
              <Pencil className="h-4 w-4" />
              Edit
            </DropdownMenuItem>
            {/* TODO 10: onSelect={() => setDeleting(anime)} */}
            <DropdownMenuItem
              onClick={() => {
                handleDelete(genre.id);
              }}
              variant="destructive"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};
