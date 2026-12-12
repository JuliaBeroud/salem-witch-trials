import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Student Presentations | The Salem Witch Trials Archive",
};

export default function PresentationsPage() {
    return (
        <main>
            <h2>Student Presentations</h2>

            <div className="resource-grid">
                <article>
                    <h3>Abigail Faulkner</h3>

                    <a
                        href="/pdfs/AbigailFaulkner.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Presentation
                    </a>
                </article>
            </div>
        </main>
    );
}