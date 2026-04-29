/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
import { Genre } from "@/lib/generated/prisma/client";

export const GenreCreateS = ({
  open,
  onEdit,
  editingItem,
  onCreate,
  handleCancel,
}: {
  open: boolean;
  handleCancel: () => void;
  editingItem: Genre | null;
  onEdit: (genre: Genre) => void;
  onCreate: (genre: Genre) => void;
}) => {
  const [title, setTitle] = useState(editingItem?.title || "");

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem?.title);
    }
  }, [editingItem]);
  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (editingItem) {
      axios
        .patch(`/api/genres/${editingItem.id}`, {
          title,
        })
        .then((res) => {
          onEdit(res.data);
        });
    } else {
      axios.post("/api/genres", { title, 
       }).then((res) => {
        onCreate(res.data);
        toast.success("success");
        handleCancel();
      });
    }
  };

  return (
    <Sheet open={open} onOpenChange={handleCancel}>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{editingItem ? "Edit" : "Add"} genre</SheetTitle>
        </SheetHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-2"
        >
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            {/* TODO 12: value + onChange → title state */}

            <Input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
              id="title"
              placeholder="Attack on Titan"
            />
          </div>
        </form>

        <SheetFooter>
          {/* TODO 16: onClick → validate + addAnime / updateAnime, then close */}
          <Button
            onClick={handleSubmit}
            type="submit"
            className="bg-purple-600 text-white hover:bg-purple-500"
          >
            Create
          </Button>
          {/* TODO 17: onClick → setEditor(null) */}
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
