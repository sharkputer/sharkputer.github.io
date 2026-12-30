---
title: "C언어 처음부터 10편 — 배열: 일주일 사탕을 한 상자에"
date: 2026-12-30 14:00:00 +0900
categories: [C언어]
tags: [c, 배열, 배열 인덱스, for, 버퍼 오버플로]
series: c-from-scratch
series_order: 10
scene: "상자가 일곱 개나 필요해요"
format: story
audience: 6편에서 for로 합을 구해 본 사람. 배열 번호가 왜 0부터인지, 배열을 쓰다가 다른 변수 값이 왜 바뀌는지 궁금해서 찾아온 사람
keywords: [C언어 배열, 배열 인덱스, 배열 0부터, 배열 합계, 배열 범위 초과]
description: 일주일 동안 먹은 사탕을 칸막이 상자 하나에 적어요. 없는 칸에 숫자를 넣으면 어떤 일이 생기는지도 봐요.
guide: >-
  같은 종류의 값을 여러 개 담는 상자, 배열을 배워요.
  건드린 적 없는 값이 바뀌어서 왔다면 [여기](#없는-칸)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
history:
  - version: "1"
    date: 2026-12-30
    note: 처음 공개
    env: Windows 11 · VS Code 1.151.0 · C/C++ 확장 1.35.6 · MSYS2 gcc 16.2.0(Rev7)
made:
  tool: Claude Code 2.1.358(Hide), Antigravity 1.6.5(검토, 그림)
  ai:
    - model: opus-5.6-xhigh
      did: 글 쓰기, 비유 그림 구성하기(종이, 말풍선, 화살표, 번호, 배치), VS Code에서 버튼으로 실행해 화면 찍기
    - model: gemini-image
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 상자) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Array declaration"
    url: https://en.cppreference.com/w/c/language/array
    note: "칸 개수를 정해 만들고, 적지 않은 나머지 칸은 0이 된다는 근거"
  - title: "Member access operators: Subscript"
    url: https://en.cppreference.com/w/c/language/operator_member_access
    note: "번호는 0부터이고, 첫 칸에서 그만큼 떨어진 칸을 뜻한다는 근거"
  - title: "Undefined behavior"
    url: https://en.cppreference.com/w/c/language/behavior
    note: "없는 칸을 건드리면 무슨 일이 생길지 정해져 있지 않다는 근거"
---

4편에서는 사흘 동안 먹은 사탕을 `mon`, `tue`, `wed` 세 상자에 담았어요. 이번에는 일주일 치를 적어 볼게요. 상자를 일곱 개 만들면 되긴 해요. 그런데 더할 때마다 일곱 개를 다 적어야 하고, 한 달이면 서른 개예요.

{% include art.html f="c-from-scratch/10-seven" cap="일주일도 이런데, 한 달이면 상자가 서른 개예요." %}

## 칸막이가 있는 상자 하나

같은 종류의 값이 여러 개일 때는 **배열**을 써요. 이름표는 하나인데 안에 칸이 여러 개 있는 상자예요. `week.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/10/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 week.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 week.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};

    printf("첫째 날 %d개\n", candy[0]);
    printf("일곱째 날 %d개\n", candy[6]);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/10/play/2-1-week.webp" w=778 h=428 alt="week.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 코드에서 일곱 칸을 만드는 candy[7] = {3, 5, 2, 7, 4, 6, 1}, 3은 터미널의 첫째 날 3개, 4는 일곱째 날 1개다." cap="① 버튼을 눌렀더니, ② 일곱 칸 중에서 ③ 첫째 날과 ④ 일곱째 날 칸만 꺼내 왔어요." %}

`int candy[7]`은 정수를 담는 칸이 일곱 개인 상자를 만들라는 말이에요. 오른쪽 중괄호 안의 숫자가 앞 칸부터 차례로 들어가요.

한 칸만 쓸 때는 이름 뒤 대괄호에 **칸 번호**를 적어요. 그런데 첫째 날이 `candy[1]`이 아니라 `candy[0]`이죠?

{% include art.html f="c-from-scratch/10-tray" cap="칸은 일곱 개, 번호는 0번부터 6번까지예요." %}

번호는 **첫 칸에서 몇 칸 더 가면 되는지**를 뜻해요. 첫 칸은 더 갈 필요가 없으니까 0, 일곱째 칸은 여섯 칸 더 가니까 6이에요.

같은 대괄호라도 뜻이 달라요. 만들 때 쓴 `[7]`은 칸의 **개수**, 꺼내거나 고칠 때 쓰는 `[6]`은 칸의 **번호**예요.

## for가 칸을 돌아요

칸을 고르는 대괄호 안에는 숫자 대신 `i` 같은 상자를 넣어도 돼요. 그러면 `for`로 모든 칸을 차례로 열 수 있어요. `week.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};
    int sum = 0;

    for (int i = 0; i < 7; i++) {
        printf("%d일째 %d개\n", i + 1, candy[i]);
        sum = sum + candy[i];
    }
    printf("일주일 동안 %d개\n", sum);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/10/play/3-1-sum.webp" w=778 h=542 alt="for로 배열을 더한 코드를 실행한 화면. 빨간 상자 1은 for의 소괄호 안, 2는 sum에 더하는 candy[i], 3은 터미널 마지막 줄 일주일 동안 28개다." cap="① 0번부터 6번까지 돌면서 ② i번 칸을 더했더니 ③ 모두 28개예요." %}

`i`가 2일 때를 들여다볼게요. `sum`에는 앞의 두 칸을 더한 8이 들어 있어요.

{% include art.html f="c-from-scratch/10-walk" cap="셋째 날 칸을 여는 바퀴예요. ① → ② → ③을 칸마다 되풀이해요." %}

1. `candy[i]` — 2번 칸을 열어요. 셋째 날에 먹은 2개가 들어 있어요.
2. `sum = sum + candy[i]` — 꺼낸 2를 `sum`에 더해요. 8이 10이 돼요.
3. `i++` — `i`가 3이 되고, 옆 칸으로 가요.

6편에서는 1부터 세서 `i <= 5`라고 썼어요. 배열은 0번부터라서 **`i = 0`에서 시작하고 `i < 칸 개수`**로 써요. 7보다 작을 때까지니까 마지막은 6번이에요. 화면에 찍을 때만 사람이 읽기 좋게 `i + 1`로 바꿨어요.

`for` 덕분에 더하는 줄은 하나예요. 칸이 서른 개가 돼도 이 줄은 그대로고요.

## 일곱 칸에 여덟째를 넣으면 {#없는-칸}

이번에는 친구에게 줄 사탕 100개를 `gift` 상자에 따로 챙겨 둬요. 그러고는 일곱째 날을 0으로 고치려다가, 번호가 0부터인 걸 깜빡했어요. `candy[6] = 0;`이라고 써야 하는데 `candy[7] = 0;`이라고 썼어요. `week.c`를 이걸로 바꾸고 실행해 보세요.

```c
#include <stdio.h>

int main(void) {
    int gift = 100;
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};

    printf("선물 상자 %d개\n", gift);
    candy[7] = 0;
    printf("선물 상자 %d개\n", gift);
    printf("일곱째 날 %d개\n", candy[6]);
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/10/play/4-1-over.webp" w=778 h=486 alt="candy[7]에 0을 넣은 코드를 실행한 화면. 빨간 상자 1은 터미널의 선물 상자 100개, 2는 코드의 candy[7] = 0, 3은 터미널의 선물 상자 0개다." cap="① 100개가 있었는데, ② candy의 7번 칸에 0을 넣었더니 ③ 선물 상자가 비었어요." %}

일곱째 날은 1개 그대로고, 엉뚱하게 `gift`가 0이 됐어요. `gift`를 고치는 줄은 어디에도 없는데요.

{% include art.html f="c-from-scratch/10-over" cap="① 7번 칸에 0을 넣으라고 했더니, ② 옆에 있던 상자가 0이 됐어요." %}

1. `candy[7]`은 첫 칸에서 일곱 칸 더 간 자리, 그러니까 **여덟째 칸**이에요. 그런 칸은 없어요.
2. C는 칸 번호가 맞는지 확인해 주지 않아요. 그 자리에 그냥 0을 넣어요. 거기에 마침 `gift`가 있었어요.

에러도 없고 문제 탭도 조용해요. 게다가 무엇이 망가질지는 그때그때 달라요. 여러분 화면에서는 `gift`가 멀쩡하거나, 다른 숫자가 나오거나, 프로그램이 갑자기 꺼질 수도 있어요. 없는 칸을 건드리면 무슨 일이 생길지 C가 정해 두지 않았거든요.

가장 흔한 실수는 `for`에 있어요. `i < 7`을 `i <= 7`로 쓰면 7번 칸까지 한 바퀴를 더 돌아요. 아까 합계를 구하던 코드라면 있지도 않은 8일째가 나오고, 합계도 엉뚱해져요. **건드린 적 없는 값이 바뀌어 있으면, 근처 배열의 번호부터 보세요.**

<details markdown="1">
<summary>더 알아보기: 숫자를 덜 적으면</summary>

중괄호에 숫자를 칸보다 적게 적으면 나머지 칸은 0이 돼요. 그래서 모든 칸을 0으로 시작하고 싶을 때는 이렇게 써요.

```c
    int candy[7] = {0};
```

함수 안에서 중괄호를 아예 안 쓰고 `int candy[7];`만 적으면, 칸마다 무슨 숫자가 들어 있을지 몰라요. 그럴 때는 값을 넣기 전에 꺼내 쓰면 안 돼요.

</details>

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 위의 일주일 치 숫자에서 사탕을 가장 많이 먹은 날을 찾아보세요. 4일째에 7개가 나와야 해요. 사탕이 가장 많았던 칸의 **번호**를 담을 상자 `best`를 만들고, 일단 0번 칸이 가장 많다고 치고 시작하면 돼요.
2. 사흘 동안 먹은 개수를 물어보고, 셋째 날부터 거꾸로 찍어 보세요. 값을 나중에 받을 때는 `int candy[3];`처럼 칸만 만들어 두면 돼요. 한 칸에 대답을 받을 때도 상자 하나일 때처럼 `&`를 붙여서 `&candy[i]`라고 써요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int candy[7] = {3, 5, 2, 7, 4, 6, 1};
    int best = 0;

    for (int i = 1; i < 7; i++) {
        if (candy[i] > candy[best]) {
            best = i;
        }
    }
    printf("%d일째에 %d개로 가장 많이 먹었어요\n", best + 1, candy[best]);
    return 0;
}
```

```text
4일째에 7개로 가장 많이 먹었어요
```

0번 칸은 이미 `best`로 골라 뒀으니까, `for`는 1번 칸부터 비교해요.

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int candy[3];

    for (int i = 0; i < 3; i++) {
        printf("%d일째 몇 개? ", i + 1);
        scanf("%d", &candy[i]);
    }
    for (int i = 2; i >= 0; i--) {
        printf("%d일째 %d개\n", i + 1, candy[i]);
    }
    return 0;
}
```

4, 8, 6으로 대답하면 이렇게 나와요.

```text
1일째 몇 개? 4
2일째 몇 개? 8
3일째 몇 개? 6
3일째 6개
2일째 8개
1일째 4개
```

거꾸로 갈 때는 마지막 번호인 2에서 시작해서, 0번 칸까지 `i--`로 하나씩 줄여요. 0번도 열어야 하니까 `i >= 0`이에요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- 배열은 이름표 하나에 칸이 여러 개인 상자예요. `int candy[7]`은 칸이 일곱 개예요.
- 칸 번호는 0부터예요. 일곱 칸이면 마지막은 6번이에요.
- 모든 칸을 돌 때는 `for (int i = 0; i < 7; i++)`처럼 써요.
- 없는 칸을 건드려도 C는 말해 주지 않아요. 다른 상자가 망가질 수 있어요.

</div>

이제 숫자가 여러 개여도 상자 하나에 이어 담을 수 있어요. 그럼 이름은요? `Jiu`는 세 글자니까 세 칸이면 될 것 같은데, 이름을 찍었더니 뒤에 엉뚱한 글자가 붙어 나와요.
