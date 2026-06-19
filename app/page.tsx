"use client";

import { useState } from "react";
import RoleForm from "./components/RoleForm";

export type Screen = "setup" | "question" | "evaluate";

export type InterviewConfig = {
  jobRole: string;
  experience: "Junior" | "Mid" | "Senior";
  questionCount: number;
};

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("setup");
  const [config, setConfig] = useState<InterviewConfig>({
    jobRole: "",
    experience: "Junior",
    questionCount: 10,
  });

  const goTo = (screen: Screen) => setCurrentScreen(screen);

  return (
    <main className="min-h-screen bg-slate-100 p-6 items-center flex justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="flex-1">
          {currentScreen === "setup" && (
            <RoleForm
              config={config}
              setConfig={setConfig}
              onStart={() => goTo("setup")}
            />
          )}
          {currentScreen === "question" && (
            <div className="p-8 text-slate-400 text-sm">
              Active Interview screen — coming soon
            </div>
          )}
          {currentScreen === "evaluate" && (
            <div className="p-8 text-slate-400 text-sm">
              Results screen — coming soon
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
