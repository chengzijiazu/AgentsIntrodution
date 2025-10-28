class CardSlider {
    constructor() {
        this.cards = document.querySelectorAll('.card');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentCardElement = document.getElementById('currentCard');
        this.totalCardsElement = document.getElementById('totalCards');

        this.currentIndex = 0;
        this.totalCards = this.cards.length;

        this.init();
    }

    init() {
        // 设置总卡片数
        this.totalCardsElement.textContent = this.totalCards;

        // 显示第一张卡片
        this.showCard(this.currentIndex);

        // 绑定事件
        this.prevBtn.addEventListener('click', () => this.prevCard());
        this.nextBtn.addEventListener('click', () => this.nextCard());

        // 添加触摸滑动支持
        this.addTouchSupport();

        // 添加键盘支持
        this.addKeyboardSupport();
    }

    showCard(index) {
        // 隐藏所有卡片
        this.cards.forEach(card => {
            card.classList.remove('active', 'prev');
        });

        // 显示当前卡片
        this.cards[index].classList.add('active');

        // 更新进度指示器
        this.currentCardElement.textContent = index + 1;

        // 更新按钮状态
        this.updateButtonStates();
    }

    nextCard() {
        if (this.currentIndex < this.totalCards - 1) {
            // 标记当前卡片为上一张
            this.cards[this.currentIndex].classList.add('prev');

            this.currentIndex++;
            this.showCard(this.currentIndex);
        }
    }

    prevCard() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.showCard(this.currentIndex);
        }
    }

    updateButtonStates() {
        // 更新上一张按钮状态
        if (this.currentIndex === 0) {
            this.prevBtn.disabled = true;
            this.prevBtn.style.opacity = '0.5';
        } else {
            this.prevBtn.disabled = false;
            this.prevBtn.style.opacity = '1';
        }

        // 更新下一张按钮状态
        if (this.currentIndex === this.totalCards - 1) {
            this.nextBtn.disabled = true;
            this.nextBtn.style.opacity = '0.5';
        } else {
            this.nextBtn.disabled = false;
            this.nextBtn.style.opacity = '1';
        }
    }

    addTouchSupport() {
        let startX = 0;
        let endX = 0;

        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        document.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
        });
    }

    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 向左滑动 - 下一张
                this.nextCard();
            } else {
                // 向右滑动 - 上一张
                this.prevCard();
            }
        }
    }

    addKeyboardSupport() {
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.prevCard();
                    break;
                case 'ArrowRight':
                case ' ':
                    e.preventDefault();
                    this.nextCard();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.currentIndex = 0;
                    this.showCard(this.currentIndex);
                    break;
                case 'End':
                    e.preventDefault();
                    this.currentIndex = this.totalCards - 1;
                    this.showCard(this.currentIndex);
                    break;
            }
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    new CardSlider();
});

// 添加页面加载动画
document.addEventListener('DOMContentLoaded', () => {
    // 添加加载完成后的淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in-out';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 防止双击缩放
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// 防止页面缩放
document.addEventListener('gesturestart', (e) => {
    e.preventDefault();
});

document.addEventListener('gesturechange', (e) => {
    e.preventDefault();
});

document.addEventListener('gestureend', (e) => {
    e.preventDefault();
});