/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Anime, Genre } from "@/lib/generated/prisma/client";

export const AnimeCreateS = ({
  open,
  onEdit,
  editingItem,
  onCreate,
  handleCancel,
}: {
  open: boolean;
  handleCancel: () => void;
  editingItem: Anime | null;
  onEdit: (anime: Anime) => void;
  onCreate: (anime: Anime) => void;
}) => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [title, setTitle] = useState(editingItem?.title || "");
  const [episodes, setEpisodes] = useState<string>(
    editingItem?.episodes ? String(editingItem.episodes) : "0",
  );
  const [genre, setGenre] = useState<number | null>(
    editingItem?.genreId ?? null,
  );
  const [img, setImg] = useState(editingItem?.image || "");

  useEffect(() => {
    axios.get("/api/genres").then((res) => {
      setGenres(res.data);
    });
  }, []);

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      setEpisodes(String(editingItem.episodes));
      setGenre(editingItem.genreId);
      setImg(editingItem.image ?? "");
    } else {
      setTitle("");
      setEpisodes("0");
      setGenre(null);
      setImg("");
    }
  }, [editingItem]);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (genre == null) {
      toast.error("Please select a genre");
      return;
    }

    const payload = {
      title,
      episodes: Number(episodes),
      genre,
      image: img,
    };

    if (editingItem) {
      axios.patch(`/api/animes/${editingItem.id}`, payload).then((res) => {
        onEdit(res.data);
        toast.success("Updated");
        handleCancel();
      });
    } else {
      axios.post("/api/animes", payload).then((res) => {
        onCreate(res.data);
        toast.success("Created");
        handleCancel();
      });
    }
  };

  return (
    <Sheet open={open} onOpenChange={handleCancel}>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{editingItem ? "Edit" : "Add"} anime</SheetTitle>
        </SheetHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-2"
        >
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              id="title"
              placeholder="Attack on Titan"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="genre">Genre</Label>
            <Select
              value={genre}
              onValueChange={(value: number | null) => setGenre(value)}
            >
              <SelectTrigger id="genre" className="w-full">
                <SelectValue placeholder="Select genre">
                  {(value: number | null) =>
                    value != null
                      ? (genres.find((g) => g.id === value)?.title ??
                        "Select genre")
                      : "Select genre"
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {genres.map((g) => (
                  <SelectItem key={g.id} value={g.id}>
                    {g.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="episodes">Episodes</Label>
            <Input
              value={episodes}
              onChange={(e) => setEpisodes(e.target.value)}
              id="episodes"
              type="number"
              min={1}
              step={1}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="image">Image URL</Label>
            <Input
              value={img}
              onChange={(e) => setImg(e.target.value)}
              id="image"
              placeholder="https://placehold.co/400x560/..."
            />
            {img && (
              <img
                src={img}
                alt="preview"
                className="mt-2 h-40 w-auto rounded object-cover"
              />
            )}
          </div>
        </form>

        <SheetFooter>
          <Button
            onClick={handleSubmit}
            type="submit"
            className="bg-purple-600 text-white hover:bg-purple-500"
          >
            {editingItem ? "Save" : "Create"}
          </Button>
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
