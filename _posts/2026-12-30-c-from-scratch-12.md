---
title: "C언어 처음부터 12편 — 2차원 배열: 극장 자리표"
date: 2026-12-30 14:10:00 +0900
categories: [C언어]
tags: [c, 2차원 배열, 배열, 중첩 반복문, 행과 열]
series: c-from-scratch
series_order: 12
scene: "내 자리에 다른 사람이 앉았어요"
format: story
audience: 10편에서 배열을, 7편에서 for 안의 for를 써 본 사람. 2차원 배열에서 앞뒤 대괄호가 헷갈려서 찾아온 사람
keywords: [C언어 2차원 배열, 이차원 배열, 배열 행 열, 2차원 배열 출력, 좌석 예약 프로그램]
description: 극장 자리표를 숫자로 만들고 예약까지 받아요. 줄과 칸을 바꿔 쓰면 누가 남의 자리에 앉는지도 봐요.
guide: >-
  줄과 칸이 있는 표를 배열 하나에 담는 법을 배워요.
  없는 칸에 넣었더니 다음 줄이 바뀌어서 왔다면 [여기](#다섯째-칸)부터, 복습하러 왔다면 [오늘 배운 것](#오늘-배운-것)만 보세요.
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
      did: 비유 그림에 나오는 캐릭터와 물건(사람, 의자, 표) 그리기
    - model: gemini-neon-high
      did: 글을 쓰지 않은 AI로서 틀린 곳과 막힐 곳 검토
  human: 사탕 이야기로 이어 가는 시리즈의 방향과 그림체를 정하고, 올리기 전에 글을 검수했어요.
sources:
  - title: "Array declaration: Multidimensional arrays"
    url: https://en.cppreference.com/w/c/language/array
    note: "2차원 배열은 줄(배열)이 여러 개 이어진 배열이라는 근거"
  - title: "Undefined behavior"
    url: https://en.cppreference.com/w/c/language/behavior
    note: "없는 칸을 건드리면 무슨 일이 생길지 정해져 있지 않다는 근거"
---

친구와 영화를 보러 왔어요. 작은 극장이라 자리가 세 줄이고, 한 줄에 네 칸이에요. 7편의 사탕 상자와 모양이 같죠? 이번에는 자리마다 사람이 앉았는지 적어 둘 거예요. **앉았으면 1, 비었으면 0**이에요. `seat.c`를 새로 만들어서 실행해 보세요.

{% include pic.html src="/assets/img/c-from-scratch/12/play/1-1-new-file.webp" w=720 h=260 t="새 파일 만드는 곳" alt="VS Code 탐색기. 빨간 상자 1은 c-lecture 줄의 새 파일 아이콘, 2는 목록에 생긴 이름 칸에 seat.c라고 친 모습이다." cap="① 새 파일 아이콘 → ② 이름을 seat.c로 치고 Enter." %}

```c
#include <stdio.h>

int main(void) {
    int seat[3][4] = {
        {1, 0, 0, 1},
        {0, 1, 1, 0},
        {0, 0, 0, 1}
    };

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            printf("%d ", seat[row][col]);
        }
        printf("\n");
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/12/play/2-1-seat.webp" w=778 h=526 alt="seat.c를 실행한 VS Code. 빨간 상자 1은 실행 버튼, 2는 코드의 seat[3][4], 3은 터미널에 나온 첫 줄 1 0 0 1, 4는 마지막 줄 0 0 0 1이다." cap="① 버튼을 눌렀더니, ② 세 줄 네 칸 자리표가 ③ 첫 줄부터 ④ 셋째 줄까지 나왔어요." %}

`int seat[3][4]`는 **네 칸짜리 줄이 세 개** 있는 배열이에요. 중괄호도 줄마다 하나씩 묶어서 적었어요. 이렇게 줄과 칸이 있는 배열을 **2차원 배열**이라고 해요.

{% include art.html f="c-from-scratch/12-seat" cap="극장을 그대로 숫자로 옮겼어요. 번호를 0부터 세면, 파란 칸은 1번 줄의 2번 칸이에요." %}

## 줄 먼저, 칸은 나중

자리 하나를 고를 때는 `seat[1][2]`처럼 대괄호를 두 번 써요. 줄을 먼저, 칸을 나중에 적어요.

{% include art.html f="c-from-scratch/12-order" cap="① 먼저 줄을 고르고 ② 그 줄에서 칸을 골라요." %}

1. 앞의 `[1]` — 1번 줄로 가요. 번호가 0부터니까 사람이 말하는 둘째 줄이에요.
2. 뒤의 `[2]` — 그 줄에서 2번 칸을 열어요. 셋째 칸이죠.

모든 자리를 찍을 때는 7편처럼 `for` 안에 `for`를 넣어요. 바깥의 `row`가 줄을, 안쪽의 `col`이 칸을 세요. 배열이라서 이번에는 둘 다 0부터예요.

## 자리를 예약해요

이제 자리를 물어보고 1을 넣어 볼게요. 사람은 첫째 줄을 1이라고 말하고 컴퓨터는 0이라고 하니까, 대답에서 **1을 빼야** 해요. `seat.c`를 이걸로 바꾸고, 둘째 줄 첫째 칸을 예약해 보세요.

```c
#include <stdio.h>

int main(void) {
    int seat[3][4] = {0};
    int r;
    int c;

    printf("몇째 줄? ");
    scanf("%d", &r);
    printf("몇째 칸? ");
    scanf("%d", &c);
    seat[r - 1][c - 1] = 1;

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            printf("%d ", seat[row][col]);
        }
        printf("\n");
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/12/play/3-1-book.webp" w=778 h=662 alt="자리를 예약하는 프로그램을 실행한 화면. 빨간 상자 1은 터미널에서 몇째 줄에 2라고 답한 줄, 2는 몇째 칸에 1이라고 답한 줄, 3은 둘째 줄 1 0 0 0이다." cap="① 둘째 줄, ② 첫째 칸이라고 했더니 ③ 둘째 줄 맨 앞이 1이 됐어요." %}

`= {0}`은 열두 칸을 모두 0으로 시작하라는 말이에요. 아직 아무도 안 앉은 극장이죠. `r`과 `c`는 `row`와 `col`의 첫 글자를 딴 이름이에요.

## 여기는 내 자리가 아닌데요

방금 코드의 `seat[r - 1][c - 1] = 1;`에서 `r`과 `c`를 바꿔 적으면 어떻게 될까요? 이 문장만 고치고, 아까처럼 2와 1로 대답해 보세요.

```c
    seat[c - 1][r - 1] = 1;
```

{% include shot.html src="/assets/img/c-from-scratch/12/play/4-1-swap.webp" w=778 h=662 alt="줄과 칸을 바꿔 적고 실행한 화면. 빨간 상자 1은 코드의 seat[c - 1][r - 1], 2는 몇째 줄에 2라고 답한 줄, 3은 몇째 칸에 1이라고 답한 줄, 4는 첫 줄 0 1 0 0이다." cap="① 줄과 칸을 바꿔 적었더니, ② 둘째 줄 ③ 첫째 칸이라고 했는데 ④ 첫째 줄 둘째 칸이 1이 됐어요." %}

{% include art.html f="c-from-scratch/12-swap" cap="영화표에는 둘째 줄 첫째 칸인데, 첫째 줄 둘째 칸에 앉았어요." %}

에러는 없어요. 컴퓨터가 보기에는 `seat[0][1]`도 멀쩡한 자리니까요. 그래서 우리가 알아봐야 해요. 상자 이름을 `row`, `col`처럼 **줄인지 칸인지 바로 보이게** 지으면 바꿔 적어도 눈에 띄어요. `r`, `c`처럼 한 글자로 줄이면 놓치기 쉬워요.

## 없는 다섯째 칸 {#다섯째-칸}

한 줄은 네 칸이라 칸 번호는 3번까지예요. 그런데 첫째 줄의 다섯째 칸, `seat[0][4]`에 사람을 앉히면 어디로 갈까요? 먼저 맞혀 보고, `seat.c`를 이걸로 바꿔서 실행하세요.

```c
#include <stdio.h>

int main(void) {
    int seat[3][4] = {0};

    seat[0][4] = 1;

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            printf("%d ", seat[row][col]);
        }
        printf("\n");
    }
    return 0;
}
```

{% include shot.html src="/assets/img/c-from-scratch/12/play/5-1-line.webp" w=778 h=486 alt="seat[0][4]에 1을 넣고 실행한 화면. 빨간 상자 1은 코드의 seat[0][4] = 1, 2는 터미널의 둘째 줄 1 0 0 0이다." cap="① 첫째 줄 다섯째 칸에 앉혔는데 ② 둘째 줄 첫째 칸에 앉아 있어요." %}

우리 눈에는 표로 보이지만, 컴퓨터 속에서는 줄이 나뉘어 있지 않아요. 0번 줄 뒤에 1번 줄, 그 뒤에 2번 줄이 한 줄로 이어져 있어요.

{% include art.html f="c-from-scratch/12-fold" cap="칸은 쭉 이어져 있어서, ① 네 칸을 더 가면 ② 다음 줄의 첫 칸이에요." %}

1. 0번 줄의 첫 칸에서 네 칸을 더 가요.
2. 0번 줄은 이미 끝났고, 거기는 1번 줄의 첫 칸이에요.

10편에서 `candy[7]`이 옆 상자를 건드린 것과 같은 일이에요. 이번에는 옆이 마침 다음 줄이었고요. 이것도 없는 칸을 쓴 거라서, 언제나 이렇게 된다고 믿고 쓰면 안 돼요.

<div class="try" markdown="1">

## 해 보기 {#해-보기}

1. 맨 처음 자리표에서 빈자리가 몇 개인지 세어 보세요. 7개가 나와야 해요.
2. 예약 프로그램을 고쳐서, 첫째 줄 다섯째 칸처럼 없는 자리를 말하면 `그런 자리는 없어요`라고 답하고 끝나게 해 보세요. 줄은 1부터 3, 칸은 1부터 4까지만 돼요. `main` 안에서 `return 0;`을 만나면 프로그램이 거기서 끝나요.

<details markdown="1">
<summary>1번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int seat[3][4] = {
        {1, 0, 0, 1},
        {0, 1, 1, 0},
        {0, 0, 0, 1}
    };
    int empty = 0;

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            if (seat[row][col] == 0) {
                empty++;
            }
        }
    }
    printf("빈자리 %d개\n", empty);
    return 0;
}
```

```text
빈자리 7개
```

</details>

<details markdown="1">
<summary>2번 답 보기</summary>

```c
#include <stdio.h>

int main(void) {
    int seat[3][4] = {0};
    int r;
    int c;

    printf("몇째 줄? ");
    scanf("%d", &r);
    printf("몇째 칸? ");
    scanf("%d", &c);
    if (r < 1 || r > 3 || c < 1 || c > 4) {
        printf("그런 자리는 없어요\n");
        return 0;
    }
    seat[r - 1][c - 1] = 1;

    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            printf("%d ", seat[row][col]);
        }
        printf("\n");
    }
    return 0;
}
```

1과 5로 대답하면 이렇게 나와요.

```text
몇째 줄? 1
몇째 칸? 5
그런 자리는 없어요
```

없는 자리면 1을 넣기 전에 끝나요. `return 0;` 대신, 예약하고 찍는 부분을 `else`로 감싸도 돼요.

</details>

</div>

<div class="learned" markdown="1">

## 오늘 배운 것 {#오늘-배운-것}

- `int seat[3][4]`는 네 칸짜리 줄이 세 개인 배열이에요.
- 자리 하나는 `seat[줄][칸]`으로 골라요. 줄이 먼저고, 둘 다 0부터예요.
- 줄과 칸을 바꿔 적어도 번역가는 알려 주지 않아요. 줄인지 칸인지 보이게 이름을 지어요.
- 컴퓨터 속에서는 모든 칸이 한 줄로 이어져 있어요. 줄 끝을 넘으면 다음 줄이 바뀔 수 있으니, 없는 칸은 쓰지 않아요.

</div>

칸은 한 줄로 이어져 있고, 없는 칸을 쓰면 옆 상자가 바뀌었죠. 그럼 상자마다 자기 자리가 있다는 말이네요. 다음에는 상자가 어디 있는지 적은 쪽지를 써서, 8편에서 사탕을 못 바꿔 준 점원에게 다시 일을 맡겨 볼게요.
