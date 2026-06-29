import { getModuleConfig } from "@/lib/moduleConfig";
import AnalyticsDashboard from "../components/AnalyticsDashboard";
import ModuleListView from "../components/ModuleListView";

type Props = {
  params: { moduleSlug: string };
};

export default function ModulePage({ params }: Props) {
  const config = getModuleConfig(params.moduleSlug);

  if (!config) {
    return (
      <div className="rounded-[2rem] border border-rose-500 bg-rose-500/10 p-8 text-center text-rose-300">
        <p>Module not found.</p>
      </div>
    );
  }

  if (params.moduleSlug === "analytics") {
    return <AnalyticsDashboard />;
  }

  return <ModuleListView moduleSlug={params.moduleSlug} config={config} />;
}
