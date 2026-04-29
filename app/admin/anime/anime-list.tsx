import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AnimeItem } from "./anime-item";
import { Anime } from "@/lib/anime-store";

export const AnimeList = ({
  animes,
  handleDelete,
  handleEdit,
}: {
  animes: Anime[];
  handleEdit: (id: number) => void;
  handleDelete: (id: number) => void;
}) => {
  return (
    <div className="overflow-hidden rounded-lg border border-purple-900/30">
      <Table>
        <TableHeader>
          <TableRow className="border-purple-900/30 hover:bg-transparent">
            <TableHead className="w-20 text-purple-300/80">Poster</TableHead>
            <TableHead className="text-purple-300/80">Title</TableHead>
            <TableHead className="text-purple-300/80">Genre</TableHead>
            <TableHead className="text-right text-purple-300/80">
              Episodes
            </TableHead>
            <TableHead className="w-16" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* TODO 8: Replace the mock rows with `animes.map((anime) => ...)` */}
          {animes.map((anime) => (
            <AnimeItem
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              key={anime.id}
              anime={anime}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
