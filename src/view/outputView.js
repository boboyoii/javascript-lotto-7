import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/message.js';

export function lottosPrint(lottos) {
  Console.print(PROGRESS_MESSAGE.PURCHASE_AMOUNT_OUTPUT(lottos.length));
  Console.print(`${lottos.join('\n')}\n`);
}

export function winningStatPrint(winningStat) {
  Console.print(PROGRESS_MESSAGE.WINNING_STAT_OUPUT(winningStat));
}

export function rateOfReturnPrint(ratio) {
  Console.print(PROGRESS_MESSAGE.RATE_OF_RETURN_OUTPUT(ratio));
}
