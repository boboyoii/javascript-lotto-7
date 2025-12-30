import { Console } from '@woowacourse/mission-utils';

export function lottosPrint(lottos) {
  Console.print(`\n${lottos.length}개를 구매했습니다.`);
  Console.print(`${lottos.join('\n')}\n`);
}
