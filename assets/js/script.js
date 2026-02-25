new Vue({
    el: '#app',
    data: {
        isPlaying: false,
        currentTime: 0,
        duration: 0,
        volume: 0.85,
        playbackRate: 1,
        progress: 0,
        video: null
    },
    methods: {
        initVideo() {
            this.video = document.getElementById('mainVideo');
            if (!this.video) return;
            this.video.addEventListener('timeupdate', this.updateProgress);
            this.video.addEventListener('loadedmetadata', () => this.duration = this.video.duration);
            this.video.addEventListener('ended', () => this.isPlaying = false);
            this.video.volume = this.volume;
            this.video.playbackRate = this.playbackRate;
        },
        togglePlay() {
            if (!this.video) return;
            this.isPlaying ? this.video.pause() : this.video.play();
            this.isPlaying = !this.isPlaying;
        },
        updateProgress() {
            if (!this.video) return;
            this.currentTime = this.video.currentTime;
            this.duration = this.video.duration || 0;
            this.progress = this.duration ? (this.currentTime / this.duration * 100) : 0;
        },
        seek(e) {
            if (!this.video) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            this.video.currentTime = pos * this.video.duration;
        },
        changeVolume() {
            if (this.video) this.video.volume = this.volume;
        },
        changeSpeed() {
            if (this.video) this.video.playbackRate = parseFloat(this.playbackRate);
        },
        toggleFullscreen() {
            const wrapper = document.querySelector('.video-wrapper');
            if (!document.fullscreenElement) wrapper.requestFullscreen();
            else document.exitFullscreen();
        },
        formatTime(seconds) {
            if (!seconds) return "00:00";
            const m = Math.floor(seconds / 60);
            const s = Math.floor(seconds % 60);
            return `${m}:${s < 10 ? '0' : ''}${s}`;
        }
    },
    mounted() {
        this.$nextTick(() => this.initVideo());
    }
});

function loadNewVideo() {
    const urlInput = document.getElementById('urlInput').value.trim();
    const fileInput = document.getElementById('fileInput');
    const video = document.getElementById('mainVideo');

    if (!video) return;

    if (fileInput.files.length > 0) {
        video.src = URL.createObjectURL(fileInput.files[0]);
    } else if (urlInput) {
        video.src = urlInput;
    } else {
        alert('لطفا آدرس را وارد کنید یا فایلی را انتخاب کنید | Please enter the address or select a file');
        return;
    }

    video.load();
    video.play();
}