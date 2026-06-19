"use client";

import { InterviewConfig } from "../page";

type Props = {
  config: InterviewConfig;
  setConfig: (config: InterviewConfig) => void;
  onStart: () => void;
};

function RoleForm({ config, setConfig, onStart }: Props) {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-8">
        {" "}
        Interview Setup
      </h1>

      {/*   Target Job Role */}

      <div className="flex flex-col gap-7">
        <div>
          <label className="block text-sm mb-2 text-slate-700 font-medium">
            Target Job Role
          </label>
          <input
            type="text"
            value={config.jobRole}
            onChange={(e) => setConfig({ ...config, jobRole: e.target.value })}
            className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            placeholder="e.g. React Developer"
          />
        </div>
      </div>

      {/* Experience Level */}

      <div>
        <label className="block text-sm my-2 text-slate-700 font-medium">
          Experience Level
        </label>
        <div className="flex rounded-lg border border-slate-300 overflow-hidden w-fit">
          {(["Junior", "Mid", "Senior"] as InterviewConfig["experience"][]).map(
            (level) => (
              <button
                key={level}
                onClick={() => setConfig({ ...config, experience: level })}
                className={`px-6 py-2 text-sm font-medium transition-colors
                  ${
                    config.experience === level
                      ? "bg-blue-500 text-white"
                      : "bg-white text-slate-600 hover:bg-slate-50"
                  }
                  ${level !== "Junior" ? "border-l border-slate-300" : ""}
                `}
              >
                {level}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Question Count */}

      <div>
        <div className="flex justify-between items-center my-2">
          <label className="text-sm font-medium text-slate-700">
            Question Count
          </label>
          <span className="text-sm text-slate-500">
            {config.questionCount} questions
          </span>
        </div>
        <input
          type="range"
          min={3}
          max={20}
          value={config.questionCount}
          onChange={(e) =>
            setConfig({ ...config, questionCount: Number(e.target.value) })
          }
          className="w-full accent-blue-500 cursor-pointer"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>3 questions</span>
          <span>20 questions</span>
        </div>
      </div>

      {/* Start Button */}
      <div className="pt-2">
        <button
          onClick={onStart}
          disabled={!config.jobRole.trim()}
          className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm shadow-sm"
        >
          Start Interview
        </button>
      </div>
    </main>
  );
}

export default RoleForm;
