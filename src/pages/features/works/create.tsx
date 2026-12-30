import React, { useState, useEffect } from 'react';
import { WorkItem } from "../../../types";
import samples from "../../../data/samples.json";
import Modal from 'react-modal';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../../../style/top.css';


const works: WorkItem[] = [
    {
        title: "キッズロードマップ",
        image: "kidsroadmap.jpg",
        description: "子育て情報サイト",
        detail: "妊娠がわかった日から3歳の誕生日までの「やること」を、時系列で案内するサイトです。\n出産予定日か誕生日を入れると、今やることが分かります。手続きの期限、準備リスト、お住まいの自治体の給付も調べられます。",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
        links: [
            { label: "サイトはこちら", url: "https://kidsroadmap.com/" },
        ],
    },
    {
        title: "Koo Winter Folio",
        image: "work-myportfolio.jpg",
        description: "ポートフォリオサイト",
        detail: "本Webページです。ReactとTypeScriptを使用し、ランディングページに仕上げました。",
        technologies: ["React", "TypeScript", "Vite", "Vercel", "Git", "GitHub"],
        links: [
            { label: "サイトはこちら", url: "https://koo-winter-folio.vercel.app/" },
            { label: "GitHub", url: "https://github.com/TakumiKusuyama/my-portfolio" },
        ],
    },
];

type Sample = { id: string; title: string; detail: string; added: string; label?: string; image?: boolean };

// 自主制作の作品（受注した仕事ではない）。1件足すときは src/data/samples.json の先頭に書き、画像を
// public/images/sample-<id>.jpg に置く。サイトは見本を public/samples/<id>/ に、ロゴや印刷物は
// image を true にして大きい画像を public/images/sample-<id>-full.jpg に置く
const concepts: WorkItem[] = (samples as Sample[]).map((s) => ({
    title: s.title,
    image: `sample-${s.id}.jpg`,
    description: s.label ?? "コンセプトデザイン",
    detail: `${s.detail}\n※自主制作のデザインです。${s.image ? "" : "名前、文章、価格は仮のものです。"}`,
    technologies: s.image ? undefined : ["HTML", "CSS", "JavaScript"],
    links: [s.image
        ? { label: "大きい画像を見る", url: `/images/sample-${s.id}-full.jpg` }
        : { label: "サイトを見る", url: `/samples/${s.id}/index.html` }],
}));

Modal.setAppElement('#root');

const Works: React.FC = () => {
    const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

    useEffect(() => {
        AOS.init({ duration: 800 });
    }, []);

    return (
        <section className="works-section" id="works">
            <h2 className="works-title">Works</h2>
            <p className="works-description">
                腕によりをかけて制作した、愛すべき成果物たちをご紹介します。
            </p>
            <div className="works-grid">
                {[...works, ...concepts].map((work) => (
                    <div className="work-card" key={work.image} onClick={() => setSelectedWork(work)} data-aos="fade-up">
                        <img src={`images/${work.image}`} alt={work.title} />
                        <p className="work-title">{work.title}<small>{work.description}</small></p>
                    </div>
                ))}
            </div>

            <Modal
                isOpen={selectedWork !== null}
                onRequestClose={() => setSelectedWork(null)}
                className="modal-content"
                overlayClassName="modal-overlay"
            >
                {selectedWork && (
                    <>
                        <h3>{selectedWork.title}</h3>
                        <img src={`images/${selectedWork.image}`} alt={selectedWork.title} style={{ width: '100%' }} />

                        {/* detail（改行処理付き） */}
                        {selectedWork.detail?.split('\n').map((line, index) => (
                            <p style={{ margin: '5px 0 0 0' }} key={index}>{line}</p>
                        ))}

                        {/* 使用技術 */}
                        {selectedWork.technologies && (
                            <div style={{ marginTop: "1rem" }}>
                                <strong>使用技術:</strong>
                                <ul style={{ paddingLeft: "1.2rem" }}>
                                    {selectedWork.technologies.map((tech, i) => (
                                        <li key={i}>{tech}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* 外部リンク */}
                        {selectedWork?.links && (
                            <div style={{ marginTop: "1rem" }}>
                                <strong>外部リンク:</strong>
                                <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                                    {selectedWork.links.map((link, index) => (
                                        <li key={index}>
                                            🔗 <a href={link.url} target="_blank" rel="noopener noreferrer">
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <button onClick={() => setSelectedWork(null)}>閉じる</button>
                    </>
                )}
            </Modal>

        </section >
    );
};

export default Works;
