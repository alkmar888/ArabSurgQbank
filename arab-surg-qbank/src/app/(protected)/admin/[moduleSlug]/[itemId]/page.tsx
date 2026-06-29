import { getModuleConfig } from "@/lib/moduleConfig";
import ModuleDetailView from "../../components/ModuleDetailView";

type Props = {
  params: { moduleSlug: string; itemId: string };
};

export default function ModuleItemPage({ params }: Props) {
  const config = getModuleConfig(params.moduleSlug);

  if (!config) {
    return (
      <div className="rounded-[2rem] border border-rose-500 bg-rose-500/10 p-8 text-center text-rose-300">
        <p>Module not found.</p>
      </div>
    );
  }

  return <ModuleDetailView moduleSlug={params.moduleSlug} config={config} itemId={params.itemId} />;
}
