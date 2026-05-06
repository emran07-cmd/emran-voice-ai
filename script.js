const synth = window.speechSynthesis;
const textInput = document.querySelector('#text-input');
const voiceSelect = document.querySelector('#voice-select');
const speakBtn = document.querySelector('#speak-btn');
const stopBtn = document.querySelector('#stop-btn');
const rate = document.querySelector('#rate');

let voices = [];

function getVoices() {
    voices = synth.getVoices();
    voiceSelect.innerHTML = '';
    
    voices.forEach((voice) => {
        const option = document.createElement('option');
        option.textContent = `${voice.name} (${voice.lang})`;
        option.setAttribute('data-lang', voice.lang);
        option.setAttribute('data-name', voice.name);
        voiceSelect.appendChild(option);
    });
}

// आवाज़ें लोड होने का इंतज़ार करें
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = getVoices;
}

speakBtn.addEventListener('click', () => {
    if (synth.speaking) {
        console.error('पहले से ही बोला जा रहा है...');
        return;
    }
    if (textInput.value !== '') {
        const utterThis = new SpeechSynthesisUtterance(textInput.value);
        
        const selectedOption = voiceSelect.selectedOptions[0].getAttribute('data-name');
        voices.forEach((voice) => {
            if (voice.name === selectedOption) {
                utterThis.voice = voice;
            }
        });

        utterThis.rate = rate.value; // आवाज़ की रफ़्तार
        synth.speak(utterThis);
    }
});

stopBtn.addEventListener('click', () => {
    synth.cancel();
});
