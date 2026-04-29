import { Button } from "@/components/ui/button";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, RotateCcw } from "lucide-react";

export const AnimeCardH = ({
  handleOpenCreate,
}: {
  handleOpenCreate: () => void;
}) => {
  return (
    <CardHeader className="flex flex-row items-start justify-between gap-4">
      <div>
        <CardTitle className="text-purple-100">Anime</CardTitle>
        <CardDescription className="text-purple-300/60">
          Create, update, or remove entries from the catalog.
        </CardDescription>
      </div>
      <div className="flex items-center gap-2">
        {/* TODO 6: Wire onClick to `handleReset` */}
        <Button
          variant="outline"
          size="sm"
          className="border-purple-900/40 bg-transparent text-purple-200 hover:bg-purple-900/30 hover:text-purple-50"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
        {/* TODO 7: Wire onClick to open the editor in "create" mode
                onClick={() => setEditor({ mode: "create" })} */}
        <Button
          size="sm"
          className="bg-purple-600 text-white hover:bg-purple-500"
          onClick={handleOpenCreate}
        >
          <Plus className="h-4 w-4" />
          Add anime
        </Button>
      </div>
    </CardHeader>
  );
};
