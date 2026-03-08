import {stdout as output} from 'node:process';
import { argv } from 'node:process';


const percent = (currentTime, total) => {
  const result = (currentTime / total) * 100
  return result;
}

function applyColor(element, color) {
  if (
    typeof color === 'string' &&
    color.startsWith('#') &&
    color.length === 7 &&
    !Number.isNaN(Number.parseInt(color.slice(1), 16))
  ) {
    const r = Number.parseInt(color.slice(1, 3), 16);
    const g = Number.parseInt(color.slice(3, 5), 16);
    const b = Number.parseInt(color.slice(5, 7), 16);

    return `\x1b[38;2;${r};${g};${b}m${element}\x1b[0m`;
  }

  return element;
}

const progress = () => {
  // Write your code here
  // Simulate progress bar from 0% to 100% over ~5 seconds
  // Update in place using \r every 100ms
  // Format: [████████████████████          ] 67%

  let barWidth = 30;
  let timeStop = 0;
  let duration = 5000;
  let interval = 100;
  let color;

  argv.forEach((element, index) => {
    if(index === 0 || index === 1) return null;
    switch(element){
      case '--duration':
        duration = Number(argv[index+1]);
        break;
      case '--interval':
        interval = Number(argv[index+1]);
        break;
      case '--length':
        barWidth = Number(argv[index+1]);
        break;
      case '--color':
        color = argv[index+1];
        break;
    }
  });

  const barElement = applyColor('█', color)
;
  const id = setInterval(() => {
    const currentPercent = Number(percent(timeStop, duration).toFixed(0));
    const filled = Math.floor((currentPercent / 100) * barWidth);
    const empty = barWidth - filled;
    const barLine = barElement.repeat(filled) + ' '.repeat(empty);
    const bar = `\r[${barLine}] ${currentPercent}%`;

    output.write(bar);

    timeStop = timeStop + interval;

    if(currentPercent >= 100) {
      clearInterval(id);
      console.log('\n');
      console.log('Done!');
    }
  },interval)

};

progress();
