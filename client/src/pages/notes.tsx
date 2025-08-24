import { Plus, Edit, Trash2, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Note } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

export default function Notes() {
  const { data: notes, isLoading } = useQuery({
    queryKey: ["/api/notes"],
  });

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "personal finance":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "tax planning":
        return "bg-green-100 text-green-800 border-green-200";
      case "investments":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "budgeting":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <StickyNote className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Loading notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900" data-testid="notes-title">
              Financial Notes
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Keep track of your financial thoughts and plans
            </p>
          </div>
          <Button className="bg-primary text-white hover:bg-blue-700" data-testid="new-note-button">
            <Plus className="mr-2 h-4 w-4" />
            New Note
          </Button>
        </div>
      </header>

      <div className="p-6 overflow-y-auto h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {notes && notes.length > 0 ? (
            notes.map((note: Note) => (
              <Card key={note.id} className="hover:shadow-md transition-shadow" data-testid={`note-card-${note.id}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2" data-testid={`note-title-${note.id}`}>
                        {note.title}
                      </CardTitle>
                      <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(note.category)}`}>
                        {note.category}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm" data-testid={`edit-note-${note.id}`}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" data-testid={`delete-note-${note.id}`}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3" data-testid={`note-content-${note.id}`}>
                    {note.content.length > 150 
                      ? `${note.content.substring(0, 150)}...`
                      : note.content
                    }
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center">
                      <StickyNote className="h-3 w-3 mr-1" />
                      <span data-testid={`note-updated-${note.id}`}>
                        Updated {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                      </span>
                    </div>
                    <span data-testid={`note-created-${note.id}`}>
                      Created {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full">
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <StickyNote className="h-16 w-16 text-gray-300 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No notes yet</h3>
                  <p className="text-gray-500 mb-6 text-center max-w-sm">
                    Create your first financial note to keep track of important information
                  </p>
                  <Button className="bg-primary text-white hover:bg-blue-700" data-testid="create-first-note-button">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Note
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Quick Categories */}
        {notes && notes.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(notes.map((note: Note) => note.category))).map((category: string) => (
                  <Button
                    key={category}
                    variant="outline"
                    size="sm"
                    className="text-sm"
                    data-testid={`filter-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {category}
                    <span className="ml-2 bg-gray-200 rounded-full px-2 py-0.5 text-xs">
                      {notes.filter((note: Note) => note.category === category).length}
                    </span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
