document.addEventListener('DOMContentLoaded', () => {

    // --- MOCK API DATA: SONGS ---
    const songs = [
        { id: 1, title: "Acoustic Breeze", artist: "Benjamin Tissot", duration: "2:37", songUrl: "https://www.bensound.com/bensound-music/bensound-acousticbreeze.mp3", albumArtUrl: "https://www.bensound.com/bensound-img/acousticbreeze.jpg" },
        { id: 2, title: "A New Beginning", artist: "Benjamin Tissot", duration: "2:23", songUrl: "https://www.bensound.com/bensound-music/bensound-anewbeginning.mp3", albumArtUrl: "https://www.bensound.com/bensound-img/anewbeginning.jpg" },
        { id: 3, title: "Creative Minds", artist: "Benjamin Tissot", duration: "2:14", songUrl: "https://www.bensound.com/bensound-music/bensound-creativeminds.mp3", albumArtUrl: "https://www.bensound.com/bensound-img/creativeminds.jpg" },
        { id: 4, title: "Jazzy Frenchy", artist: "Benjamin Tissot", duration: "1:44", songUrl: "https://www.bensound.com/bensound-music/bensound-jazzyfrenchy.mp3", albumArtUrl: "https://www.bensound.com/bensound-img/jazzyfrenchy.jpg" },
        { id: 5, title: "Summer", artist: "Benjamin Tissot", duration: "3:30", songUrl: "https://www.bensound.com/bensound-music/bensound-summer.mp3", albumArtUrl: "https://www.bensound.com/bensound-img/summer.jpg" }
    ];

    // --- MOCK API DATA: FRIENDS ---
    const friends = [
        { name: "Alex", avatar: "https://i.pravatar.cc/40?img=1", listeningTo: "Creative Minds" },
        { name: "Maria", avatar: "https://i.pravatar.cc/40?img=2", listeningTo: "Summer" },
        { name: "John", avatar: "https://i.pravatar.cc/40?img=3", listeningTo: "Jazzy Frenchy" },
    ];

    // --- DOM ELEMENTS ---
    const songList = document.getElementById('song-list');
    const friendsActivityList = document.getElementById('friends-activity-list');
    const audioPlayer = document.getElementById('audio-player');
    
    // Player Bar Elements
    const playerAlbumArt = document.getElementById('player-album-art');
    const playerSongTitle = document.getElementById('player-song-title');
    const playerSongArtist = document.getElementById('player-song-artist');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progress = document.getElementById('progress');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');

    // --- STATE ---
    let currentSongIndex = 0;
    let isPlaying = false;

    // --- FUNCTIONS ---
    
    function loadSongList() {
        songList.innerHTML = '';
        songs.forEach((song, index) => {
            const li = document.createElement('li');
            li.className = 'song-item';
            li.innerHTML = `
                <img src="${song.albumArtUrl}" alt="${song.title}">
                <div class="song-item-details">
                    <h4>${song.title}</h4>
                </div>
                <p class="song-item-artist">${song.artist}</p>
                <p class="song-item-duration">${song.duration}</p>
            `;
            li.addEventListener('click', () => {
                loadSong(index);
                playSong();
            });
            songList.appendChild(li);
        });
    }

    function loadFriendsActivity() {
        friendsActivityList.innerHTML = '';
        friends.forEach(friend => {
            const li = document.createElement('li');
            li.className = 'friend-activity-item';
            li.innerHTML = `
                <img src="${friend.avatar}" alt="${friend.name}">
                <div class="friend-info">
                    <h4>${friend.name}</h4>
                    <p><i class="fas fa-music"></i>${friend.listeningTo}</p>
                </div>
            `;
            friendsActivityList.appendChild(li);
        });
    }

    function loadSong(index) {
        currentSongIndex = index;
        const song = songs[currentSongIndex];
        playerAlbumArt.src = song.albumArtUrl;
        playerSongTitle.textContent = song.title;
        playerSongArtist.textContent = song.artist;
        audioPlayer.src = song.songUrl;
    }

    function playSong() {
        isPlaying = true;
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        audioPlayer.play();
    }

    function pauseSong() {
        isPlaying = false;
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        audioPlayer.pause();
    }

    function togglePlayPause() {
        if (!audioPlayer.src) return; // Don't do anything if no song is loaded
        isPlaying ? pauseSong() : playSong();
    }

    function prevSong() {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
        loadSong(currentSongIndex);
        playSong();
    }
    
    function nextSong() {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
        loadSong(currentSongIndex);
        playSong();
    }

    function updateProgress(e) {
        const { duration, currentTime } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
        durationEl.textContent = formatTime(duration);
        currentTimeEl.textContent = formatTime(currentTime);
    }
    
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    function setProgress(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audioPlayer.duration;
        audioPlayer.currentTime = (clickX / width) * duration;
    }

    // --- EVENT LISTENERS ---
    playPauseBtn.addEventListener('click', togglePlayPause);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', nextSong);
    progressBar.addEventListener('click', setProgress);

    // --- INITIALIZATION ---
    loadSongList();
    loadFriendsActivity();
});