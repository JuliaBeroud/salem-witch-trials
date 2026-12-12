"use client";

type SpeakButtonProps = {
    word: string;
};

export default function SpeakButton({
    word,
}: SpeakButtonProps) {
    function speakWord() {
        const speech = new SpeechSynthesisUtterance(word);
        window.speechSynthesis.speak(speech);
    }

    return (
        <button
            className="speak-button"
            onClick={speakWord}
            aria-label={`Pronounce ${word}`}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 5L6 9H3v6h3l5 4V5z" />
                <path d="M15 9.5c1.3 1.3 1.3 3.7 0 5" />
            </svg>
        </button>
    );
}