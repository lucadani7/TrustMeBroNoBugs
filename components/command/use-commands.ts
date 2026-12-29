"use client";

import {
  CalendarClock,
  Eye,
  FlaskConical,
  Hammer,
  RotateCcw,
  ServerCrash,
  ShieldAlert,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useDemo } from "@/components/demo/demo-provider";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { useToast } from "@/components/ui/toast";

export interface Command {
  label: string;
  group: "Actions" | "Go to";
  icon: LucideIcon;
  run: () => void;
}

const BLAME_MESSAGES = [
  "Backend has been blamed. The bug is still in the frontend.",
  "Backend replied: \"works on my machine\".",
  "Backend blamed DevOps. DevOps blamed DNS.",
  "It was DNS.",
] as const;

const AI_MESSAGES = [
  "AI added to every button. Nothing else changed.",
  "More AI added. Our valuation went up 40%.",
  "Maximum AI reached. We are now an AI company.",
] as const;

export function useCommands(): Command[] {
  const router = useRouter();
  const showToast = useToast();
  const demo = useDemo();

  const navigation = NAV_ITEMS.map<Command>(({ label, icon, href }) => ({
    label,
    group: "Go to",
    icon,
    run: () => router.push(href),
  }));

  if (demo.isClientWatching) {
    return [
      ...navigation,
      { label: "Exit live view", group: "Actions", icon: Eye, run: demo.toggleClientWatching },
    ];
  }

  return [
    {
      label: "Blame backend",
      group: "Actions",
      icon: ServerCrash,
      run: () => {
        demo.blameBackend();
        showToast(BLAME_MESSAGES[demo.blameCount % BLAME_MESSAGES.length]);
      },
    },
    {
      label: demo.aiLevel === 0 ? "Add AI" : "Add more AI",
      group: "Actions",
      icon: Sparkles,
      run: () => {
        demo.addAi();
        showToast(AI_MESSAGES[Math.min(demo.aiLevel, AI_MESSAGES.length - 1)]);
      },
    },
    {
      label: "Move deadline",
      group: "Actions",
      icon: CalendarClock,
      run: () => showToast(`Deadline moved. New launch: ${demo.moveDeadline()}.`),
    },
    { label: "Run security audit", group: "Actions", icon: ShieldAlert, run: demo.openAudit },
    {
      label: "Write tests",
      group: "Actions",
      icon: FlaskConical,
      run: () => showToast("Command not found. It never has been.", "error"),
    },
    {
      label: "Break something",
      group: "Actions",
      icon: Hammer,
      run: demo.skipToNextStage,
    },
    {
      label: "Client is watching",
      group: "Actions",
      icon: Eye,
      run: demo.toggleClientWatching,
    },
    { label: "Restart demo", group: "Actions", icon: RotateCcw, run: demo.restart },
    ...navigation,
  ];
}
