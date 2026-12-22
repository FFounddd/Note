(() => {
  const form = document.getElementById('codeForm');
  const codeInput = document.getElementById('accessCode');
  const submitButton = document.getElementById('submitButton');
  const entryScreen = document.getElementById('entryScreen');
  const messageScreen = document.getElementById('messageScreen');
  const messageText = document.getElementById('messageText');
  const errorMessage = document.getElementById('errorMessage');
  const audio = document.getElementById('transmissionAudio');
  const recordId = document.getElementById('recordId');
  const typingStatus = document.getElementById('typingStatus');
  let runToken = 0;

  document.getElementById('sessionId').textContent = Math.random().toString(16).slice(2, 6).toUpperCase();

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  function returnToEntry() {
    runToken++;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    messageScreen.hidden = true;
    messageScreen.classList.remove('complete');
    entryScreen.hidden = false;
    codeInput.value = '';
    errorMessage.textContent = '';
    submitButton.disabled = false;
    submitButton.textContent = 'ENTER ↵';
    codeInput.focus();
  }

  async function typeMessage(text, token) {
    messageText.textContent = '';
    for (const character of text) {
      if (token !== runToken) return;
      messageText.textContent += character;
      await sleep(character === '\n' ? 210 : 24);
    }
  }

  async function playRecord(record) {
    const token = ++runToken;
    entryScreen.hidden = true;
    messageScreen.hidden = false;
    messageText.textContent = '';
    recordId.textContent = record.id || 'REC-UNFILED';
    typingStatus.textContent = 'DECODING MESSAGE...';
    submitButton.disabled = true;

    let audioFinished = false;
    let audioFailed = false;
    audio.onended = () => { audioFinished = true; };
    audio.onerror = () => { audioFailed = true; audioFinished = true; };
    audio.src = record.audio;
    audio.currentTime = 0;
    const playback = audio.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch(() => { audioFailed = true; audioFinished = true; });
    }

    await typeMessage(record.message, token);
    if (token !== runToken) return;
    typingStatus.textContent = audioFailed ? 'MESSAGE DECODED // AUDIO UNAVAILABLE' : 'MESSAGE DECODED // AWAITING END OF TRANSMISSION';

    // Wait for the audio to finish, but don't strand the visitor if a file is missing.
    const started = Date.now();
    while (!audioFinished && token === runToken && Date.now() - started < 180000) await sleep(100);
    if (token !== runToken) return;
    messageScreen.classList.add('complete');
    typingStatus.textContent = 'TRANSMISSION COMPLETE';
    await sleep(1800);
    if (token === runToken) returnToEntry();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const code = codeInput.value.trim().toUpperCase();
    const record = window.RETRIEVAL_RECORDS[code];
    if (!record) {
      errorMessage.textContent = 'RETRIEVAL PHRASE NOT RECOGNIZED.';
      codeInput.select();
      return;
    }
    if (!record.audio || !record.message) {
      errorMessage.textContent = 'RECORD INCOMPLETE. CONTACT ARCHIVE ADMINISTRATION.';
      return;
    }
    playRecord(record);
  });

  codeInput.focus();
})();
