import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const GenreDeleteD = ({
  open,
  handleDeleteCancel,
  onDelete,
}: {
  open: boolean;
  handleDeleteCancel: () => void;
  onDelete: () => void;
}) => {
  return (
    <AlertDialog open={open} onOpenChange={handleDeleteCancel}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this anime?</AlertDialogTitle>
          <AlertDialogDescription>
            This anime will be removed from the catalog. This cannot be undone
            from the UI — use Reset to restore the seed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          {/* TODO 19: onClick={handleDelete} */}
          <AlertDialogAction
            onClick={() => {
              onDelete();
            }}
            className="bg-red-600 text-white hover:bg-red-500"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
