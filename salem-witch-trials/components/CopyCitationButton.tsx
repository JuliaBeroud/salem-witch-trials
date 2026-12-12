"use client";

type CopyCitationButtonProps = {
    citation: string;
};

export default function CopyCitationButton({
    citation,
}: CopyCitationButtonProps) {
    function copyCitation() {
        navigator.clipboard.writeText(citation);
    }

    return (
        <button
            className="copy-citation"
            onClick={copyCitation}
        >
            Copy Citation
        </button>
    );
}