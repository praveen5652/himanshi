
document.addEventListener('DOMContentLoaded', function() {
    const musicSwitch = document.querySelector('.musicControlBtn input');
    const bgMusic = document.getElementById('bgMusic');
    const titleSpan = document.querySelector('.musicControlBtn .slider .title');

    // Initial display: "Play"
    titleSpan.textContent = 'Play';

    musicSwitch.addEventListener('change', function() {
        if (musicSwitch.checked) {
            bgMusic.play();
            titleSpan.textContent = 'Pause';
        } else {
            bgMusic.pause();
            titleSpan.textContent = 'Play';
        }
    });

    // Optional: If the audio ends, reset switch to off and text to "Play"
    bgMusic.addEventListener('ended', function() {
        musicSwitch.checked = false;
        titleSpan.textContent = 'Play';
    });
});

        function createStars() {
            const container = document.getElementById('stars-container');
            const starCount = 60;
            for (let i = 0; i < starCount; i++) {
                const star = document.createElement('div');
                star.className = `star ${getRandomStarSize()}`;
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 70 + '%';
                star.style.animationDelay = Math.random() * 2 + 's';
                star.addEventListener('mouseenter', showStarMessage);
                star.addEventListener('mouseleave', hideStarMessage);
                star.addEventListener('click', createHeartEffect);
                container.appendChild(star);
            }
        }
        function getRandomStarSize() {
            const rand = Math.random();
            if (rand < 0.6) return 'small';
            if (rand < 0.85) return 'medium';
            return 'large';
        }
        function showStarMessage(e) {
            const tooltip = document.getElementById('starTooltip');
            const message = starMessages[Math.floor(Math.random() * starMessages.length)];
            tooltip.textContent = message;
            tooltip.style.left = e.pageX + 10 + 'px';
            tooltip.style.top = e.pageY - 10 + 'px';
            tooltip.classList.add('show');
        }
        function hideStarMessage() {
            const tooltip = document.getElementById('starTooltip');
            tooltip.classList.remove('show');
        }
        function createHeartEffect(e) {
            const hearts = ['💖', '💕', '💝', '💗', '💓', '💞'];
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = e.pageX - 10 + 'px';
            heart.style.top = e.pageY - 10 + 'px';
            document.body.appendChild(heart);
            setTimeout(() => {
                document.body.removeChild(heart);
            }, 3000);
        }
        function createShootingStar() {
            const shootingStar = document.createElement('div');
            shootingStar.className = 'shooting-star';
            shootingStar.style.left = '-100px';
            shootingStar.style.top = Math.random() * 50 + '%';
            shootingStar.style.width = '200px';
            document.body.appendChild(shootingStar);
            setTimeout(() => {
                document.body.removeChild(shootingStar);
            }, 3000);
        }
        function changeMessage(type) {
            const titleElement = document.getElementById('loveTitle');
            const messageElement = document.getElementById('loveMessage');
            titleElement.textContent = loveMessages[type].title;
            messageElement.innerHTML = loveMessages[type].message;
            titleElement.style.animation = 'none';
            messageElement.style.animation = 'none';
            setTimeout(() => {
                titleElement.style.animation = 'titleShine 3s ease-in-out infinite alternate';
            }, 100);
            for(let i = 0; i < 5; i++) {
                setTimeout(() => {
                    createHeartEffect({
                        pageX: Math.random() * window.innerWidth,
                        pageY: Math.random() * window.innerHeight
                    });
                }, i * 200);
            }
        }
        document.addEventListener('DOMContentLoaded', function() {
            createStars();
            setInterval(() => {
                const stars = document.querySelectorAll('.star');
                const randomStar = stars[Math.floor(Math.random() * stars.length)];
                randomStar.style.animation = 'none';
                setTimeout(() => {
                    randomStar.style.animation = 'twinkle 2s infinite alternate';
                }, 100);
            }, 3000);
            setInterval(createShootingStar, 10000);
        });
        document.addEventListener('mousemove', function(e) {
            const stars = document.querySelectorAll('.star.large');
            stars.forEach(star => {
                const rect = star.getBoundingClientRect();
                const starX = rect.left + rect.width / 2;
                const starY = rect.top + rect.height / 2;
                const distance = Math.sqrt((e.clientX - starX) ** 2 + (e.clientY - starY) ** 2);
                if (distance < 100) {
                    star.style.boxShadow = '0 0 20px #fff, 0 0 40px #87ceeb, 0 0 60px #ff69b4';
                } else {
                    star.style.boxShadow = '0 0 15px #fff, 0 0 30px #87ceeb, 0 0 45px #4169e1';
                }
            });
        });
        function playRomanticVibes() {
            const music = document.getElementById('romanticMusic');
            if (music.paused) {
                music.volume = 0.4;
                music.play();
            }
        }
        document.querySelector('.moon').addEventListener('dblclick', function() {
            alert('🌙 "चांद की कसम, तुमसे ज्यादा प्यार किसी से नहीं है!" 💖');
            for(let i = 0; i < 3; i++) {
                setTimeout(createShootingStar, i * 1000);
            }
            playRomanticVibes();
        });


        
        
