"use client";

import clsx from "clsx";
import { Search } from "lucide-react";
import { useId, useState, type KeyboardEvent } from "react";
import { useDemo } from "@/components/demo/demo-provider";
import { Modal } from "@/components/ui/modal";
import { useCommands, type Command } from "./use-commands";

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const commands = useCommands();
  const { isClientWatching } = useDemo();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listId = useId();

  const search = query.trim().toLowerCase();
  const results = commands.filter(({ label }) => label.toLowerCase().includes(search));

  function run(command: Command) {
    onClose();
    command.run();
  }

  function moveTo(index: number) {
    const next = (index + results.length) % results.length;
    setActiveIndex(next);
    document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: "nearest" });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;
    if (event.key === "ArrowDown") moveTo(activeIndex + 1);
    else if (event.key === "ArrowUp") moveTo(activeIndex - 1);
    else if (event.key === "Enter") run(results[activeIndex]);
    else return;
    event.preventDefault();
  }

  return (
    <Modal label="Command palette" onClose={onClose} position="top" className="overflow-hidden">
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="size-4 text-muted" aria-hidden="true" />
        <input
          autoFocus
          role="combobox"
          aria-label="Search commands"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results.length > 0 ? `${listId}-${activeIndex}` : undefined}
          placeholder="Type a command or search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          className="h-13 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
        />
      </div>

      <ul id={listId} role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
        {results.map((command, index) => {
          const { label, group, icon: Icon } = command;
          const isActive = index === activeIndex;
          return (
            <li key={`${group}-${label}`} role="presentation">
              {results[index - 1]?.group !== group && (
                <p className="px-3 pt-3 pb-1.5 text-xs text-muted">{group}</p>
              )}
              <div
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isActive}
                onPointerMove={() => setActiveIndex(index)}
                onClick={() => run(command)}
                className={clsx(
                  "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm",
                  isActive && "bg-surface",
                )}
              >
                <Icon
                  className={clsx("size-4", isActive ? "text-accent" : "text-muted")}
                  aria-hidden="true"
                />
                {label}
              </div>
            </li>
          );
        })}
      </ul>
      {results.length === 0 && (
        <p role="status" className="px-5 pb-8 text-center text-sm text-muted">
          {isClientWatching ? "No results found." : "No results. Try lowering your expectations."}
        </p>
      )}
    </Modal>
  );
}
