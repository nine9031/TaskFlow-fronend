import { useEffect, useState } from "react";
import { useTaskStore } from "../stores/useTaskStore";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PlusCircle, Trash2, Edit, Save, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Dashboard() {
  const {
    tasks,
    isLoading,
    error,
    fetchTasks,
    createTask,
    deleteTask,
    updateTask,
  } = useTaskStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
  });
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTask, setEditingTask] = useState({
    title: "",
    description: "",
    status: "",
    priority: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    await createTask({ ...newTask });
    setNewTask({
      title: "",
      description: "",
      status: "todo",
      priority: "medium",
    });
    setIsDialogOpen(false);
  };

  const startEditing = (task) => {
    setEditingTaskId(task._id);
    setEditingTask({ ...task });
  };

  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditingTask({ title: "", description: "", status: "", priority: "" });
  };

  const saveEditing = async () => {
    setSaving(true);
    await updateTask(editingTaskId, editingTask);
    setSaving(false);
    setEditingTaskId(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "done":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "in-progress":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      case "medium":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      default:
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    }
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "done").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const todo = tasks.filter((t) => t.status === "todo").length;
    const completionRate =
      total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, inProgress, todo, completionRate };
  };

  const stats = getTaskStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            TaskFlow Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Organize your tasks efficiently and boost your productivity with our
            intuitive task management system.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">
                    Total Tasks
                  </p>
                  <p className="text-3xl font-bold">{stats.total}</p>
                </div>
                <div className="h-12 w-12 bg-blue-400/20 rounded-full flex items-center justify-center">
                  <PlusCircle className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">
                    Completed
                  </p>
                  <p className="text-3xl font-bold">{stats.completed}</p>
                </div>
                <div className="h-12 w-12 bg-green-400/20 rounded-full flex items-center justify-center">
                  <div className="h-6 w-6 rounded-full bg-white"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">
                    In Progress
                  </p>
                  <p className="text-3xl font-bold">{stats.inProgress}</p>
                </div>
                <div className="h-12 w-12 bg-yellow-400/20 rounded-full flex items-center justify-center">
                  <div className="h-6 w-6 bg-white rounded-full border-2 border-yellow-300"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">
                    Completion Rate
                  </p>
                  <p className="text-3xl font-bold">{stats.completionRate}%</p>
                </div>
                <div className="h-12 w-12 bg-purple-400/20 rounded-full flex items-center justify-center">
                  <div className="text-2xl">🎯</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Your Tasks
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  Manage and track your progress
                </p>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Task
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <form onSubmit={handleCreate}>
                    <DialogHeader>
                      <DialogTitle>Create New Task</DialogTitle>
                      <DialogDescription>
                        Enter the details for your new task below.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="title">
                          Title <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="title"
                          value={newTask.title}
                          onChange={(e) =>
                            setNewTask({ ...newTask, title: e.target.value })
                          }
                          placeholder="Task name"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="desc">
                          Description{" "}
                          <span className="text-muted-foreground text-xs font-normal">
                            (optional)
                          </span>
                        </Label>
                        <textarea
                          id="desc"
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          value={newTask.description}
                          onChange={(e) =>
                            setNewTask({
                              ...newTask,
                              description: e.target.value,
                            })
                          }
                          placeholder="Add more details about this task..."
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="status">Status</Label>
                          <select
                            id="status"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={newTask.status}
                            onChange={(e) =>
                              setNewTask({ ...newTask, status: e.target.value })
                            }
                          >
                            <option value="todo">To Do</option>
                            <option value="in-progress">In Progress</option>
                            <option value="done">Done</option>
                          </select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="priority">Priority</Label>
                          <select
                            id="priority"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={newTask.priority}
                            onChange={(e) =>
                              setNewTask({
                                ...newTask,
                                priority: e.target.value,
                              })
                            }
                          >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsDialogOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={isLoading || !newTask.title.trim()}
                      >
                        Save Task
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Kanban Board */}
          <div className="p-6">
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-red-600 dark:text-red-400 text-sm">
                  {error}
                </p>
              </div>
            )}

            {isLoading && tasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-300">
                  Loading tasks...
                </p>
              </div>
            ) : tasks.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No tasks yet
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Create your first task to get started!
                </p>
                <Button
                  onClick={() => setIsDialogOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <PlusCircle className="mr-2 h-4 w-4" /> Create Task
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    id: "todo",
                    title: "To Do",
                    color: "bg-gray-100 dark:bg-gray-700",
                    headerColor: "bg-gray-200 dark:bg-gray-600",
                  },
                  {
                    id: "in-progress",
                    title: "In Progress",
                    color: "bg-blue-100 dark:bg-blue-900/20",
                    headerColor: "bg-blue-200 dark:bg-blue-800",
                  },
                  {
                    id: "done",
                    title: "Done",
                    color: "bg-green-100 dark:bg-green-900/20",
                    headerColor: "bg-green-200 dark:bg-green-800",
                  },
                ].map((col) => (
                  <div
                    key={col.id}
                    className={`rounded-xl ${col.color} p-4 min-h-[500px]`}
                  >
                    <div className={`rounded-lg ${col.headerColor} p-3 mb-4`}>
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                          {col.title}
                        </h3>
                        <span className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                          {tasks.filter((t) => t.status === col.id).length}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {tasks.filter((t) => t.status === col.id).length === 0 ? (
                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                          <div className="text-3xl mb-2">📋</div>
                          <p className="text-sm">No tasks here</p>
                        </div>
                      ) : (
                        tasks
                          .filter((t) => t.status === col.id)
                          .map((task) => (
                            <Card
                              key={task._id}
                              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-shadow"
                            >
                              {editingTaskId === task._id ? (
                                <CardContent className="p-4 space-y-4">
                                  <div className="space-y-2">
                                    <Label htmlFor={`edit-title-${task._id}`}>
                                      Title
                                    </Label>
                                    <Input
                                      id={`edit-title-${task._id}`}
                                      value={editingTask.title}
                                      onChange={(e) =>
                                        setEditingTask({
                                          ...editingTask,
                                          title: e.target.value,
                                        })
                                      }
                                      required
                                    />
                                  </div>
                                  <div className="space-y-2">
                                    <Label
                                      htmlFor={`edit-description-${task._id}`}
                                    >
                                      Description
                                    </Label>
                                    <textarea
                                      id={`edit-description-${task._id}`}
                                      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                      value={editingTask.description}
                                      onChange={(e) =>
                                        setEditingTask({
                                          ...editingTask,
                                          description: e.target.value,
                                        })
                                      }
                                      placeholder="Add more details about this task..."
                                    />
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label
                                        htmlFor={`edit-status-${task._id}`}
                                      >
                                        Status
                                      </Label>
                                      <select
                                        id={`edit-status-${task._id}`}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                        value={editingTask.status}
                                        onChange={(e) =>
                                          setEditingTask({
                                            ...editingTask,
                                            status: e.target.value,
                                          })
                                        }
                                      >
                                        <option value="todo">To Do</option>
                                        <option value="in-progress">
                                          In Progress
                                        </option>
                                        <option value="done">Done</option>
                                      </select>
                                    </div>
                                    <div className="space-y-2">
                                      <Label
                                        htmlFor={`edit-priority-${task._id}`}
                                      >
                                        Priority
                                      </Label>
                                      <select
                                        id={`edit-priority-${task._id}`}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                        value={editingTask.priority}
                                        onChange={(e) =>
                                          setEditingTask({
                                            ...editingTask,
                                            priority: e.target.value,
                                          })
                                        }
                                      >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                      </select>
                                    </div>
                                  </div>
                                  <div className="flex justify-end gap-2 pt-4">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={cancelEditing}
                                    >
                                      <X className="h-4 w-4 mr-1" /> Cancel
                                    </Button>
                                    <Button
                                      size="sm"
                                      onClick={saveEditing}
                                      disabled={saving}
                                    >
                                      <Save className="h-4 w-4 mr-1" />{" "}
                                      {saving ? "Saving..." : "Save"}
                                    </Button>
                                  </div>
                                </CardContent>
                              ) : (
                                <>
                                  <div
                                    className="flex-1 flex flex-col cursor-pointer hover:bg-secondary/20 transition-colors"
                                    onClick={() => startEditing(task)}
                                  >
                                    <CardHeader className="pb-3">
                                      <div className="flex justify-between items-start gap-2">
                                        <CardTitle
                                          className="text-lg leading-tight line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                                          onClick={() => startEditing(task)}
                                        >
                                          {task.title}
                                        </CardTitle>
                                      </div>
                                      <div className="flex flex-wrap gap-2 text-xs mt-2 font-medium">
                                        <span
                                          className={`px-2 py-0.5 rounded-full border ${getStatusColor(task.status)}`}
                                        >
                                          {task.status
                                            .replace("-", " ")
                                            .toUpperCase()}
                                        </span>
                                        <span
                                          className={`px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}
                                        >
                                          {task.priority.toUpperCase()}
                                        </span>
                                      </div>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                                        {task.description ||
                                          "No description provided."}
                                      </p>
                                    </CardContent>
                                  </div>
                                  <CardFooter className="flex justify-between border-t border-gray-200 dark:border-gray-600 pt-4 mt-auto bg-gray-50 dark:bg-gray-700">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => startEditing(task)}
                                      className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
                                    >
                                      <Edit className="h-4 w-4 mr-1" /> Edit
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => deleteTask(task._id)}
                                      className="text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
                                    >
                                      <Trash2 className="h-4 w-4 mr-1" /> Delete
                                    </Button>
                                  </CardFooter>
                                </>
                              )}
                            </Card>
                          ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
