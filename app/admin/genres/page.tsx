"use client";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import axios from "axios";
import { GenreList } from "./genre-list";
import { GenreCardH } from "./genre-cardh";
import { GenreCreateS } from "./genre-createS";
import { toast } from "sonner";
import { GenreDeleteD } from "./genre-deleteD";
import { Genre } from "@/lib/generated/prisma/client";

export const MOCK_GENRES = [
  "Action",
  "Romance",
  "Comedy",
  "Fantasy",
  "Sci-Fi",
  "Slice of Life",
];

export default function AdminGenrePage() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingItem, setDeletingItem] = useState<null | number>(null);
  const [editingItem, setEditingItem] = useState<null | Genre>(null);

  useEffect(() => {
    axios.get("/api/genres").then((res) => {
      setGenres(res.data);
    });
  }, []);
  const handleEdit = (id: number) => {
    setIsCreating(true);
    setEditingItem(
      genres.find((genre) => {
        return genre.id == id;
      }) || null,
    );
  };
  const handleEditConfirm = (genre: Genre) => {
    setGenres(
      genres.map((item) => {
        if (item.id != genre?.id) return item;
        return genre;
      }),
    );
    handleCancel();
  };
  const handleOpenCreate = () => {
    setIsCreating(true);
  };
  const handleCancel = () => {
    setIsCreating(false);
    setEditingItem(null);
  };
  const onCreate = (genre: Genre) => {
    setGenres([genre, ...genres]);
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
    axios.delete(`/api/genres/${deletingItem}`).then((res) => {
      setGenres(
        genres.filter((genres) => {
          return genres.id != deletingItem;
        }),
      );
      toast.success("deleted");
      handleDeleteCancel();
    });
  };

  return (
    <>
      <Card className="border-purple-900/30 bg-zinc-900/60">
        <GenreCardH handleOpenCreate={handleOpenCreate} />

        <CardContent>
          <GenreList
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            genres={genres}
          />

          <p className="mt-4 text-xs text-purple-300/50">
            Data is stored in <code className="font-mono">localStorage</code>.
            Use Reset to restore the seed from{" "}
            <code className="font-mono">data/anime.json</code>.
          </p>
        </CardContent>
      </Card>

      <GenreCreateS
        onCreate={onCreate}
        handleCancel={handleCancel}
        open={isCreating}
        editingItem={editingItem}
        onEdit={handleEditConfirm}
      />

      <GenreDeleteD
        onDelete={handleDeleteConfirm}
        open={isDeleting}
        handleDeleteCancel={handleDeleteCancel}
      />
    </>
  );
}
