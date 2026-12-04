// 알림 문구용 금액 표시(client/src/money.ts와 같은 규칙). 10조 이상이면 "20조 이상"처럼 조 단위로 짧게 줄인다(딱 떨어지면 "150조원").
const SHORT_FROM = 10e12;

export function won(n: number): string {
  const abs = Math.abs(n);
  if (abs < SHORT_FROM) return `${n.toLocaleString()}원`;
  const jo = `${n < 0 ? "-" : ""}${Math.floor(abs / 1e12).toLocaleString()}조`;
  return abs % 1e12 === 0 ? `${jo}원` : `${jo} 이상`;
}
