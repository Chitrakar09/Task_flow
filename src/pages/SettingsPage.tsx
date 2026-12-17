import { useEffect, useState } from "react";
import type { ButtonHTMLAttributes, FormEvent, ReactNode } from "react";
import { Check, Pencil, Trash2, UserRound } from "lucide-react";
import { Button } from "../components/customUi/Button";
import { Field, Input } from "../components/customUi/Input";
import { useUser } from "../contexts/userContext";
import { cn } from "../lib/cn";
import { useTask } from "../contexts/taskContext";

/* -------------------------------------------------------------------------- */
/* UI-only demo data                                                           */
/* -------------------------------------------------------------------------- */

// MOCK: stands in for the real number of tasks. Replace with `tasks.length` from useTask().
const MOCK_TASK_COUNT = 24;

const USERNAME_MAX_LENGTH = 30;

/** Returns an error message, or an empty string when the username is valid. */
function validateUsername(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter a username.";
  if (trimmed.length < 3) return "Username must be at least 3 characters.";
  return "";
}

/* -------------------------------------------------------------------------- */
/* Small shared pieces                                                         */
/* -------------------------------------------------------------------------- */

interface DangerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** "solid" for the final confirmation, "outline" for the entry-point button. */
  tone?: "solid" | "outline";
}

/** Destructive button. The shared Button has no destructive variant, so this mirrors its sizing. */
function DangerButton({
  tone = "outline",
  className,
  type = "button",
  ...props
}: DangerButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/40 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        tone === "solid"
          ? "bg-danger text-white shadow-card hover:bg-danger/90"
          : "border border-danger/30 bg-white text-danger hover:bg-danger/10",
        className,
      )}
      {...props}
    />
  );
}

interface SettingsCardProps {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}

/** White card with a title, a description and a body. Used for both sections. */
function SettingsCard({ id, title, description, children }: SettingsCardProps) {
  return (
    <section
      aria-labelledby={id}
      className="rounded-xl border border-line bg-white shadow-card"
    >
      <div className="border-b border-line p-5 sm:px-6">
        <h2 id={id} className="text-base font-semibold text-ink">
          {title}
        </h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Page header                                                                 */
/* -------------------------------------------------------------------------- */

function PageHeader() {
  return (
    <header>
      <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Settings
      </h1>
      <p className="mt-1 text-muted">
        Manage your account preferences and task data.
      </p>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* Profile / username                                                          */
/* -------------------------------------------------------------------------- */

interface UsernameEditorProps {
  initialValue: string;
  onSave: (username: string) => void;
  onCancel: () => void;
}

function UsernameEditor({
  initialValue,
  onSave,
  onCancel,
}: UsernameEditorProps) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const message = validateUsername(value);
    if (message) {
      setError(message);
      return;
    }
    onSave(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Field label="Username" htmlFor="settings-username" required>
        <Input
          id="settings-username"
          type="text"
          autoFocus
          autoComplete="username"
          maxLength={USERNAME_MAX_LENGTH}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onCancel();
          }}
          aria-invalid={error !== ""}
          aria-describedby={error ? "settings-username-error" : undefined}
        />
        {error && (
          <p
            id="settings-username-error"
            role="alert"
            className="mt-1.5 text-xs text-danger"
          >
            {error}
          </p>
        )}
      </Field>

      <div className="flex gap-3 sm:justify-end">
        <Button
          variant="secondary"
          onClick={onCancel}
          className="flex-1 sm:flex-none"
        >
          Cancel
        </Button>
        <Button type="submit" className="flex-1 sm:flex-none">
          <Check className="h-4 w-4" aria-hidden="true" />
          Save
        </Button>
      </div>
    </form>
  );
}

function ProfileSection() {
  // The current username is only READ from the user context.
  const { userName: currentUserName, setUsername } = useUser();

  // UI-only: the edited name lives in local state and is not persisted anywhere.
  const [userName, setUserName] = useState(currentUserName);
  const [isEditing, setIsEditing] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const handleSave = (newUsername: string) => {
    setUsername(newUsername); // this is the context api function imported from useUser()
    setUserName(newUsername);
    setIsEditing(false);
    setJustSaved(true);
  };

  return (
    <SettingsCard
      id="profile-heading"
      title="Profile"
      description="Manage how your name appears throughout TaskFlow."
    >
      {isEditing ? (
        <UsernameEditor
          initialValue={userName}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint text-lg font-semibold text-brand"
            >
              {userName ? (
                userName.charAt(0).toUpperCase()
              ) : (
                <UserRound className="h-5 w-5" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted">Username</p>
              <p className="truncate text-base font-semibold text-ink">
                {userName || "Not set"}
              </p>
              {justSaved && (
                <p
                  role="status"
                  className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-done"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Username updated
                </p>
              )}
            </div>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              setJustSaved(false);
              setIsEditing(true);
            }}
            className="w-full sm:w-auto"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
            Change Username
          </Button>
        </div>
      )}
    </SettingsCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Delete confirmation dialog                                                  */
/* -------------------------------------------------------------------------- */

interface DeleteConfirmationDialogProps {
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * Confirmation step for deleting all tasks. Follows the same overlay pattern as TaskModal.
 * The project has no shadcn AlertDialog, so this lives here. If you add one later,
 * swap it in; the title, text and buttons are the only things to carry over.
 */
function DeleteConfirmationDialog({
  onCancel,
  onConfirm,
}: DeleteConfirmationDialogProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-line bg-white p-5 shadow-xl sm:max-w-md sm:rounded-2xl sm:p-6"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger">
            <Trash2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="delete-dialog-title"
              className="text-lg font-semibold text-ink"
            >
              Delete all tasks?
            </h2>
            <p
              id="delete-dialog-description"
              className="mt-1.5 text-sm text-muted"
            >
              Are you sure you want to permanently delete all your tasks? This
              action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          {/* autoFocus puts focus on the safe option so Enter can't delete by accident. */}
          <Button
            autoFocus
            variant="secondary"
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <DangerButton
            tone="solid"
            onClick={onConfirm}
            className="w-full sm:w-auto"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete All Tasks
          </DangerButton>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Data management                                                             */
/* -------------------------------------------------------------------------- */

function DataManagementSection() {
  // UI-only: a fake task count so the confirmation has a visible result.
  const { tasks } = useTask();
  const [taskCount, setTaskCount] = useState(tasks.length);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [justDeleted, setJustDeleted] = useState(false);
  const { deleteAllTasks } = useTask();
  const handleConfirm = () => {
    deleteAllTasks();
    setTaskCount(0);
    setJustDeleted(true);
    setDialogOpen(false);
  };

  return (
    <SettingsCard
      id="data-heading"
      title="Data Management"
      description="Manage your task data and keep your workspace organized."
    >
      <div className="flex flex-col gap-4 rounded-lg border border-danger/20 bg-danger/5 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-ink">Delete All Tasks</h3>
          <p className="mt-1 text-sm text-muted">
            Permanently delete all your tasks. This action cannot be undone.
          </p>
          <p role="status" className="mt-2 text-xs font-medium text-muted">
            {justDeleted
              ? "All tasks deleted."
              : `data: ${taskCount} tasks`}
          </p>
        </div>
        <DangerButton
          onClick={() => setDialogOpen(true)}
          disabled={taskCount === 0}
          className="w-full shrink-0 sm:w-auto"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Delete All Tasks
        </DangerButton>
      </div>

      {dialogOpen && (
        <DeleteConfirmationDialog
          onCancel={() => setDialogOpen(false)}
          onConfirm={handleConfirm}
        />
      )}
    </SettingsCard>
  );
}

/* -------------------------------------------------------------------------- */
/* The page                                                                    */
/* -------------------------------------------------------------------------- */

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-8 lg:pt-8">
      <PageHeader />
      <ProfileSection />
      <DataManagementSection />
    </div>
  );
}
