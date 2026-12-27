import React, { useState, useEffect } from 'react';
import { WorkItem } from "../../../types";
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
        title: "エンタメラバー",
        image: "entamelover.jpg",
        description: "エンタメ情報ブログの作り直し",
        detail: "WordPressで運営していたブログを、記事とURLを引き継いだまま作り直しました。\n出演情報や発売情報は、運営者がスプレッドシートに入力すると自動でサイトに反映されます。",
        technologies: ["Next.js", "React", "TypeScript", "GitHub Actions", "Google Sheets API", "YouTube Data API"],
        links: [
            { label: "サイトはこちら", url: "https://entamelover.com/" },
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
                {works.map((work, index) => (
                    <div className="work-card" key={index} onClick={() => setSelectedWork(work)} data-aos="fade-up">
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
