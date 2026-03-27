import SkillBuilderForm from '@/components/skill/SkillBuilderForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Skill Blueprint Designer",
    description: "Configure and build custom skill blueprints for your AI agents.",
};

export default function SkillBuilderPage() {
    return (
        <main>
            <SkillBuilderForm />
        </main>
    );
}
