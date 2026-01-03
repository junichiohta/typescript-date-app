import { format } from 'date-fns';

function updateTime(): void {
  const now = new Date();
  const formattedTime = format(now, 'yyyy-MM-dd HH:mm:ss');
  
  const timeElement = document.getElementById('time');
  if (timeElement) {
    timeElement.textContent = formattedTime;
  }
}

// 初回実行
updateTime();

// 1秒ごとに更新
setInterval(updateTime, 1000);
