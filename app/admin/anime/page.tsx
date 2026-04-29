"use client";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Anime } from "@/lib/anime-store";
import axios from "axios";
import { AnimeList } from "./anime-list";
import { AnimeCardH } from "./anime-cardh";
import { AnimeCreateS } from "./anime-createS";
import { toast } from "sonner";
import { AnimeDeleteD } from "./anime-deleteD";

export const MOCK_GENRES = [
  "Action",
  "Romance",
  "Comedy",
  "Fantasy",
  "Sci-Fi",
  "Slice of Life",
];

export default function AdminAnimePage() {
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingItem, setDeletingItem] = useState<null | number>(null);
  const [editingItem, setEditingItem] = useState<null | Anime>(null);

  useEffect(() => {
    axios.get("/api/animes").then((res) => {
      setAnimes(res.data);
    });
  }, []);
  const handleEdit = (id: number) => {
    setIsCreating(true);
    setEditingItem(
      animes.find((anime) => {
        return anime.id == id;
      }) || null,
    );
  };
  const handleEditConfirm = (anime: Anime) => {
    setAnimes(
      animes.map((item) => {
        if (item.id != anime?.id) return item;
        return anime;
      }),
    );
  };
  const handleOpenCreate = () => {
    setIsCreating(true);
  };
  const handleCancel = () => {
    setIsCreating(false);
    setEditingItem(null);
  };
  const onCreate = (anime: Anime) => {
    setAnimes([anime, ...animes]);
  };
  const handleDeleteCancel = () => {
    setIsDeleting(false);
    setDeletingItem(null);
  };
  const handleDelete = (id: number) => {
    setIsDeleting(true);
    setDeletingItem(id);
  };
  const handleDeleteConfirm = () => {
    axios.delete(`/api/animes/${deletingItem}`).then((res) => {
      setAnimes(
        animes.filter((anime) => {
          return anime.id != deletingItem;
        }),
      );
      toast.success("deleted");
      handleDeleteCancel();
    });
  };

  return (
    <>
      <Card className="border-purple-900/30 bg-zinc-900/60">
        <AnimeCardH handleOpenCreate={handleOpenCreate} />

        <CardContent>
          <AnimeList
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            animes={animes}
          />

          <p className="mt-4 text-xs text-purple-300/50">
            Data is stored in <code className="font-mono">localStorage</code>.
            Use Reset to restore the seed from{" "}
            <code className="font-mono">data/anime.json</code>.
          </p>
        </CardContent>
      </Card>

      <AnimeCreateS
        onCreate={onCreate}
        handleCancel={handleCancel}
        open={isCreating}
        editingItem={editingItem}
        onEdit={handleEditConfirm}
      />

      <AnimeDeleteD
        onDelete={handleDeleteConfirm}
        open={isDeleting}
        handleDeleteCancel={handleDeleteCancel}
      />
    </>
  );
}
