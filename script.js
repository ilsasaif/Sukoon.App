<script>
let audioCtx = null;
let oscillator = null;
let gainNode = null;
let sleepTimer = null;
let isPlaying = false;

// Page par smooth scroll
function show(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// Mood select karna
function setMood(mood){
  let text = {
    Happy: 'Alhamdulillah! Aaj aap khush hain. Isi energy ko barkarar rakhen.',
    Sad: 'Koi baat nahi, udaas hona normal hai. Ek gehri saans len.',
    Anxious: 'Pareshan na hon. Calm Sounds chala kar thora relax karen.',
    Calm: 'MashaAllah, aap bilkul pur-sukoon hain.'
  };
  document.getElementById('moodText').innerText = 'Your mood today: ' + mood + ' - ' + text[mood];
  localStorage.setItem('sukoonMood', mood);
}

// Calm sound chalana
function playSound(){
  if(isPlaying) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  oscillator = audioCtx.createOscillator();
  gainNode = audioCtx.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = 220;
  gainNode.gain.value = 0.15;

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  oscillator.start();

  isPlaying = true;
  document.getElementById('status').innerText = 'Playing';
}

// Sound band karna
function stopSound(){
  if(oscillator){
    try{ oscillator.stop(); }catch(e){}
    oscillator = null;
  }
  if(audioCtx){
    audioCtx.close();
    audioCtx = null;
  }
  isPlaying = false;
  clearTimeout(sleepTimer);
  document.getElementById('status').innerText = 'Stopped';
  document.getElementById('timerText').innerText = '';
}

// Volume change karna
function setVolume(value){
  document.getElementById('volText').innerText = value + '%';
  if(gainNode){
    gainNode.gain.value = (value / 100) * 0.3;
  }
}

// Sleep timer lagana
function setTimer(minutes){
  clearTimeout(sleepTimer);
  if(!isPlaying) playSound();

  document.getElementById('timerText').innerText =
    'Sleep timer set: Sound ' + minutes + ' minutes baad band ho jayega';

  sleepTimer = setTimeout(function(){
    stopSound();
    alert('Sleep timer khatam, sound band kar diya gaya hai');
  }, minutes * 60 * 1000);
}

// Journal save karna
function saveEntry(){
  let text = document.getElementById('entry').value.trim();

  if(text === ''){
    document.getElementById('msg').innerText = 'Pehle kuch likhen, phir save karen';
    return;
  }

  localStorage.setItem('sukoonJournal', text);
  document.getElementById('msg').innerText = 'Entry saved successfully';
  document.getElementById('saved').innerText = text;
  document.getElementById('entry').value = '';
}

// Page khulte hi purana data load karna
window.onload = function(){
  let oldJournal = localStorage.getItem('sukoonJournal');
  if(oldJournal){
    document.getElementById('saved').innerText = oldJournal;
  }

  let oldMood = localStorage.getItem('sukoonMood');
  if(oldMood){
    document.getElementById('moodText').innerText = 'Your last mood: ' + oldMood;
  }
};
</script>