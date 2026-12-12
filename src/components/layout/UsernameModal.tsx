import { useState } from "react";
import { UserRound, ArrowRight, X } from "lucide-react";
import { Button } from "../customUi/Button";
import { Field, Input } from "../customUi/Input";
import { useUser } from "../../contexts/userContext";

export function UsernameModal() {
  const [userName, setUserName] = useState("");
  const [error, setError] = useState("");
  const { setUsername } = useUser();

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    const trimmedUsername = userName.trim();

    if (!trimmedUsername) {
      setError("Please enter a username.");
      return;
    }

    if (trimmedUsername.length < 3) {
      setError("Username must be at least 3 characters.");
      return;
    }
    setUsername(trimmedUsername);
    localStorage.setItem("userName", JSON.stringify(userName));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="username-title"
        className="relative w-full max-w-md animate-in fade-in zoom-in-95 duration-200 rounded-2xl border border-line bg-white p-7 shadow-2xl sm:p-8"
      >
        {/* Icon */}
        <div className="flex justify-center">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <UserRound size={23} strokeWidth={1.8} />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-7 space-y-2 text-center">
          <h2
            id="username-title"
            className="text-xl font-semibold tracking-tight text-ink"
          >
            Let's get you started!
          </h2>

          <p className="text-sm leading-relaxed text-muted">
            What should we call you? Enter a username to personalize your
            TaskFlow experience.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 text-center">
          <Field label="Your username" htmlFor="username" required>
            <Input
              id="username"
              type="text"
              placeholder="e.g. Alex"
              value={userName}
              onChange={(e) => {
                setUserName(e.target.value);
                setError("");
              }}
              autoFocus
              autoComplete="username"
              maxLength={30}
              aria-invalid={!!error}
              aria-describedby={error ? "username-error" : undefined}
            />

            {error && (
              <p
                id="username-error"
                role="alert"
                className="mt-1.5 text-xs text-danger"
              >
                {error}
              </p>
            )}
          </Field>

          <Button type="submit" className="w-full">
            Get started
            <ArrowRight size={16} />
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-muted">
          Your productivity journey starts here.
        </p>
      </div>
    </div>
  );
}
