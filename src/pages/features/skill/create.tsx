import React from "react";
import SkillOrganism from "./SkillChart";
import SkillLevel from "./SkillLevel";

const otherSkills = [
    { label: "画面", items: "Next.js、Vue、Nuxt、Tailwind CSS" },
    { label: "サーバー", items: "FastAPI、PHP" },
    { label: "アプリ", items: "Swift、SwiftUI" },
    { label: "AI開発", items: "Claude Code、Cursor" },
    { label: "AI文章", items: "Claude Haiku 4.5、Gemini 2.5 Flash、GPT-4o、GPT-4.1 nano" },
    { label: "AI画像", items: "Nano Banana 2（Gemini 3.1 Flash Image）" },
    { label: "AI動画", items: "Veo 3.1、Kling 2.6" },
    { label: "AI音声", items: "Google Cloud Text-to-Speech、Lyria 3" },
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