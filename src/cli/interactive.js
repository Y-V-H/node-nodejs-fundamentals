import readline from 'readline';
import {stdout as output, stdin as input} from 'node:process';

const interactive = () => {
  // Write your code here
  // Use readline module for interactive CLI
  // Support commands: uptime, cwd, date, exit
  // Handle Ctrl+C and unknown commands
  const rl = readline.createInterface({ input, output });
  rl.setPrompt('> ');
  rl.prompt();
  rl.on('line', (input) => {
    const value = input.toLowerCase();
    switch(value){
      case 'uptime':
        const time = process.uptime().toFixed(2);
        console.log(`Uptime: ${time}s`);
        break;
      case 'cwd':
        console.log(process.cwd());
        break;
      case 'date':
        const date = new Date();
        console.log(date.toISOString())
        break;
      case 'exit':
        console.log('Goodbye!');
        rl.close();
        return;
      default:
        console.log('Unknown command')
    }
    rl.prompt();
  });

  rl.on('SIGINT', () => {
    console.log('Goodbye!');
    rl.close();
  });

  rl.on('close', () => {
    console.log('Goodbye!');
    process.exit(0);
  });
};

interactive();
