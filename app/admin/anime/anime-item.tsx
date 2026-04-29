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
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

export const AnimeItem = ({
  anime,
  handleEdit,
  handleDelete,
}: {
  anime: Anime;
  handleEdit: (id: number) => void;
  handleDelete: (id: number) => void;
}) => {
  return (
    <TableRow
      key={anime.id}
      className="border-purple-900/30 hover:bg-purple-900/10"
    >
      <TableCell>
        <img
          src={anime.image}
          alt={anime.title}
          className="h-14 w-10 rounded-md object-cover"
        />
      </TableCell>
      <TableCell className="font-medium text-purple-100">
        {anime.title}
      </TableCell>
      <TableCell>
        <Badge
          variant="secondary"
          className="bg-purple-600/20 text-purple-200 hover:bg-purple-600/30"
        >
          {anime.genre.title}
        </Badge>
      </TableCell>
      <TableCell className="text-right font-mono text-sm text-purple-200">
        {anime.episodes}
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
                handleEdit(anime.id);
              }}
              variant="destructive"
            >
              <Pencil className="h-4 w-4" />
              Edit
            </DropdownMenuItem>
            {/* TODO 10: onSelect={() => setDeleting(anime)} */}
            <DropdownMenuItem
              onClick={() => {
                handleDelete(anime.id);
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
