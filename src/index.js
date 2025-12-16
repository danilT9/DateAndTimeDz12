class CountdownTimer {
    constructor({selector, targetDate}) {
        this.selector = selector,
        this.targetDate = targetDate
    };
    start() {
        const daysEl = document.querySelector('[data-value="days"]');
        const hoursEl = document.querySelector('[data-value="hours"]');
        const minsEl = document.querySelector('[data-value="mins"]');
        const secsEl = document.querySelector('[data-value="secs"]');
        const ms = this.targetDate.getTime();
        setInterval(() => {
            const time = new Date().getTime() - ms;
            const days = Math.abs(Math.floor(time / (1000 * 60 * 60 * 24)));
            const hours = Math.abs(Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
            const mins = Math.abs(Math.floor((time % (1000 * 60 * 60)) / (1000 * 60)));
            const secs = Math.abs(Math.floor((time % (1000 * 60)) / 1000));
            daysEl.textContent = days
            hoursEl.textContent = hours
            minsEl.textContent = mins
            secsEl.textContent = secs
        }, 1000);

    }
}

new CountdownTimer({
  selector: '#timer-1',
  targetDate: new Date('Jul 17, 2026'),
}).start();