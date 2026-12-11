function speakWord(word) {
    const speech = new SpeechSynthesisUtterance(word);

    window.speechSynthesis.speak(speech);
}

function copyCitation(citation) {
    navigator.clipboard.writeText(citation);
}