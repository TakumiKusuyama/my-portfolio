import React from "react";
import RadarChartBlock from "../../../components/common/RadarChartBlock";
import { SkillData } from "../../../types";
import styles from "../../../style/skill.module.css";

const frontAndDesignData: SkillData[] = [
    { subject: "HTML/CSS", value: 3 },
    { subject: "React", value: 3 },
    { subject: "Next.js", value: 3 },
    { subject: "JavaScript/TypeScript", value: 3 },
    { subject: "Canva", value: 2 },
    { subject: "Figma", value: 1 },
];

const backEndData: SkillData[] = [
    { subject: "Java", value: 3 },
    { subject: "Python", value: 3 },
    { subject: "Node.js", value: 2 },
    { subject: "Spring Boot3", value: 2 },
    { subject: "MySQL", value: 3 },
    { subject: "PostgreSQL", value: 1 },
];

const devOpsData: SkillData[] = [
    { subject: "Linux", value: 3 },
    { subject: "Git/GitHub", value: 3 },
    { subject: "AWS", value: 2 },
    { subject: "GitHub Actions", value: 3 },
    { subject: "Cloudflare", value: 2 },
    { subject: "GA4/GTM", value: 2 },
];

const aiData: SkillData[] = [
    { subject: "Claude Code", value: 4 },
    { subject: "Claude API", value: 2 },
    { subject: "OpenAI API", value: 2 },
    { subject: "Nano Banana 2", value: 2 },
    { subject: "Gemini API", value: 3 },
    { subject: "Veo/Kling", value: 2 },
];

const SkillChart: React.FC = () => {
    return (
        <div className={styles.container}>
            <RadarChartBlock title="Front-And-Design" color="#f78ca2" data={frontAndDesignData} />
            <RadarChartBlock title="Back-End" color="#80cbc4" data={backEndData} />
            <RadarChartBlock title="DevOps" color="#ffd180" data={devOpsData} />
            <RadarChartBlock title="AI" color="#9fa8da" data={aiData} />
        </div>
    );
};


export default SkillChart;
