export const PROGRESS_MESSAGE = Object.freeze({
  INPUT_PURCHASE_AMOUNT: '구입금액을 입력해 주세요.\n',
  INPUT_WINNING_NUMBER: '당첨 번호를 입력해 주세요.\n',
  INPUT_BONUS_NUMBER: '\n보너스 번호를 입력해 주세요.\n',
  PURCHASE_AMOUNT_OUTPUT: (amount) => `\n${amount}개를 구매했습니다.`,
  WINNING_STAT_OUPUT: (winningStat) =>
    `\n당첨 통계
---
3개 일치 (5,000원) - ${winningStat[4]}개
4개 일치 (50,000원) - ${winningStat[3]}개
5개 일치 (1,500,000원) - ${winningStat[2]}개
5개 일치, 보너스 볼 일치 (30,000,000원) - ${winningStat[1]}개
6개 일치 (2,000,000,000원) - ${winningStat[0]}개\n`,
  RATE_OF_RETURN_OUTPUT: (ratio) => `총 수익률은 ${ratio}%입니다.`,
});

export const ERROR_MESSAGE = Object.freeze({
  NOT_THOUSAND_UNIT: '[ERROR] 1,000원 단위가 아닙니다.',
  INVALID_LOTTO_LENGTH: '[ERROR] 로또 번호는 6개여야 합니다.',
  OUT_OF_RANGE_NUMBER: '[ERROR] 로또 번호는 1~45 범위 내의 숫자여야합니다.',
  NOT_POSITIVE_INTEGER: '[ERROR] 로또 번호는 양의 정수여야 합니다.',
  HAS_DUPLICATION:
    '[ERROR] 로또 번호와 보너스 번호는 중복되지 않는 수로 구성되어야 합니다.',
});
