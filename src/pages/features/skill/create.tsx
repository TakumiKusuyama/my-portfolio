import React from "react";
import SkillOrganism from "./SkillChart";
import SkillLevel from "./SkillLevel";

const otherSkills = [
    { label: "画面", items: "Next.js、Vue、Nuxt、Tailwind CSS" },
    { label: "サーバー", items: "FastAPI、PHP" },
    { label: "アプリ", items: "Swift、SwiftUI" },
    { label: "AI", items: "Claude、OpenAI API、Gemini API" },
    { label: "環境", items: "Cloudflare、GitHub Actions、WordPress" },
];

const SkillFeature: React.FC = () => {
    return (
        <div id="skills">
            <h1 style={{ textAlign: "center" }}>My Skill Set</h1>
            <SkillOrganism />
            <SkillLevel />
            <div className="other-skills">
                <h3>そのほかに使う技術</h3>
                <dl>
                    {otherSkills.map(({ label, items }) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{items}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
};

export default SkillFeature;