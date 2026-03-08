exports.parseCommand = (command) => {
  const commandLower = command.toLowerCase();
  const sendMoneyRegex = /send (\d+) rupees to (\w+)/;
  const transferMoneyRegex = /transfer (\d+) to (\w+)/;
  const payMoneyRegex = /pay (\d+) rupees to (\w+)/;

  let match = commandLower.match(sendMoneyRegex);
  if (match) {
    return {
      action: 'send',
      amount: parseInt(match[1]),
      receiver: match[2],
    };
  }

  match = commandLower.match(transferMoneyRegex);
  if (match) {
    return {
      action: 'send',
      amount: parseInt(match[1]),
      receiver: match[2],
    };
  }

  match = commandLower.match(payMoneyRegex);
  if (match) {
    return {
      action: 'send',
      amount: parseInt(match[1]),
      receiver: match[2],
    };
  }

  if (commandLower.includes('check balance')) {
    return {
      action: 'check_balance',
    };
  }

  if (commandLower.includes('transaction history')) {
    return {
      action: 'history',
    };
  }

  return {
    action: 'unknown',
  };
};
