import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Genre } from "@/lib/generated/prisma/client";
import { GenreItem } from "./genre-item";

export const GenreList = ({
  genres,
  handleDelete,
  handleEdit,
}: {
  genres: Genre[];
  handleEdit: (id: number) => void;
  handleDelete: (id: number) => void;
}) => {
  return (
    <div className="overflow-hidden rounded-lg border border-purple-900/30">
      <Table>
        <TableHeader>
          <TableRow className="border-purple-900/30 hover:bg-transparent">
            <TableHead className="text-purple-300/80">Title</TableHead>
          
            <TableHead className="w-16" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* TODO 8: Replace the mock rows with `animes.map((anime) => ...)` */}
          {genres.map((genre) => (
            <GenreItem
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              key={genre.id}
              genre={genre}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
