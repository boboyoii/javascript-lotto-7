import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/message.js';

export function lottosPrint(lottos) {
  Console.print(`\n${lottos.length}개를 구매했습니다.`);
  Console.print(`${lottos.join('\n')}\n`);
}

export function winningStatPrint(winningStat) {
  Console.print(PROGRESS_MESSAGE.WINNING_STAT_OUPUT(winningStat));
}
